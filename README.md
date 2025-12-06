# Portfolio CMS Backend

A custom-built CMS backend for managing portfolio content.

## Tech Stack

- Node.js + Express.js
- MongoDB + Mongoose
- Cloudinary (Image uploads)
- JWT Authentication
- Nodemailer (Contact form emails)

## Setup

1. Clone the repository
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Create a \`.env\` file based on \`.env.example\`:
   \`\`\`bash
   cp .env.example .env
   \`\`\`

4. Update the environment variables in \`.env\`

5. Start the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

## API Endpoints

### Authentication
- \`POST /api/auth/register\` - Register admin user
- \`POST /api/auth/login\` - Login
- \`GET /api/auth/me\` - Get current user
- \`PUT /api/auth/profile\` - Update profile
- \`PUT /api/auth/password\` - Change password

### Content APIs
- \`/api/about\` - About section (GET, PUT)
- \`/api/skills\` - Skills (CRUD)
- \`/api/projects\` - Projects (CRUD)
- \`/api/blogs\` - Blogs (CRUD)
- \`/api/experience\` - Experience (CRUD)
- \`/api/testimonials\` - Testimonials (CRUD)
- \`/api/services\` - Services (CRUD)

### Contact
- \`POST /api/contact\` - Submit contact form (public)
- \`GET /api/contact\` - Get all messages (protected)
- \`PUT /api/contact/:id/read\` - Mark as read
- \`PUT /api/contact/:id/archive\` - Archive message

### Media Upload
- \`POST /api/upload/image\` - Upload single image
- \`POST /api/upload/images\` - Upload multiple images
- \`GET /api/upload/media\` - Get all media
- \`DELETE /api/upload/:id\` - Delete media

## Folder Structure

\`\`\`
backend/
├── config/
│   ├── db.js
│   └── cloudinary.js
├── controllers/
│   ├── auth.controller.js
│   ├── about.controller.js
│   ├── skill.controller.js
│   ├── project.controller.js
│   ├── blog.controller.js
│   ├── experience.controller.js
│   ├── testimonial.controller.js
│   ├── service.controller.js
│   ├── contact.controller.js
│   └── upload.controller.js
├── middleware/
│   └── auth.middleware.js
├── models/
│   ├── User.model.js
│   ├── About.model.js
│   ├── Skill.model.js
│   ├── Project.model.js
│   ├── Blog.model.js
│   ├── Experience.model.js
│   ├── Testimonial.model.js
│   ├── Service.model.js
│   ├── Contact.model.js
│   └── Media.model.js
├── routes/
│   └── ... (all route files)
├── server.js
├── package.json
└── .env.example
\`\`\`
