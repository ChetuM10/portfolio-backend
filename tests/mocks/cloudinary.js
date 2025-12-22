// Mock Cloudinary for tests
export const v2 = {
  config: jest.fn(),
  uploader: {
    upload: jest.fn().mockResolvedValue({
      public_id: "test-public-id",
      secure_url: "https://res.cloudinary.com/test/image/upload/test.jpg",
      format: "jpg",
      width: 800,
      height: 600,
      bytes: 12345,
    }),
    destroy: jest.fn().mockResolvedValue({ result: "ok" }),
  },
  api: {
    delete_resources: jest.fn().mockResolvedValue({ deleted: {} }),
  },
};

export default { v2 };
