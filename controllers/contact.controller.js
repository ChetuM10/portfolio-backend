import Contact from "../models/Contact.model.js";
import nodemailer from "nodemailer";
import { paginateQuery } from "../utils/pagination.js";
import logger from "../utils/logger.js";

// Create transporter for sending emails
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

// @desc    Get all messages
// @route   GET /api/contact
export const getMessages = async (req, res) => {
  try {
    const { archived, read } = req.query;
    const filter = {};

    if (archived === "true") filter.isArchived = true;
    else filter.isArchived = false;

    if (read === "true") filter.isRead = true;
    else if (read === "false") filter.isRead = false;

    const { data, pagination } = await paginateQuery(
      Contact,
      filter,
      req.query,
      {
        sort: { createdAt: -1 },
      }
    );

    res.json({ success: true, data, pagination });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single message
// @route   GET /api/contact/:id
export const getMessage = async (req, res) => {
  try {
    const message = await Contact.findById(req.params.id);
    if (!message) {
      return res
        .status(404)
        .json({ success: false, message: "Message not found" });
    }
    res.json({ success: true, data: message });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create message (public endpoint)
// @route   POST /api/contact
export const createMessage = async (req, res) => {
  try {
    const message = await Contact.create(req.body);

    // Send email notification (optional)
    if (process.env.SMTP_HOST && process.env.SMTP_USER) {
      try {
        const transporter = createTransporter();
        await transporter.sendMail({
          from: process.env.EMAIL_FROM,
          to: process.env.EMAIL_FROM,
          subject: `New Contact Form: ${req.body.subject || "No Subject"}`,
          html: `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${req.body.name}</p>
            <p><strong>Email:</strong> ${req.body.email}</p>
            <p><strong>Phone:</strong> ${req.body.phone || "N/A"}</p>
            <p><strong>Subject:</strong> ${req.body.subject || "N/A"}</p>
            <p><strong>Message:</strong></p>
            <p>${req.body.message}</p>
          `,
        });
      } catch (emailError) {
        console.error("Email sending failed:", emailError);
      }
    }

    res.status(201).json({ success: true, data: message });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Mark message as read
// @route   PUT /api/contact/:id/read
export const markAsRead = async (req, res) => {
  try {
    const message = await Contact.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true }
    );
    if (!message) {
      return res
        .status(404)
        .json({ success: false, message: "Message not found" });
    }
    res.json({ success: true, data: message });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Archive message
// @route   PUT /api/contact/:id/archive
export const archiveMessage = async (req, res) => {
  try {
    const message = await Contact.findByIdAndUpdate(
      req.params.id,
      { isArchived: true },
      { new: true }
    );
    if (!message) {
      return res
        .status(404)
        .json({ success: false, message: "Message not found" });
    }
    res.json({ success: true, data: message });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete message
// @route   DELETE /api/contact/:id
export const deleteMessage = async (req, res) => {
  try {
    const message = await Contact.findByIdAndDelete(req.params.id);
    if (!message) {
      return res
        .status(404)
        .json({ success: false, message: "Message not found" });
    }
    res.json({ success: true, data: {} });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
