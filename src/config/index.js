require("dotenv").config();

module.exports = {
  port: parseInt(process.env.PORT, 10) || 8001,
  host: process.env.HOST || "0.0.0.0",
  mockUser: {
    id: process.env.MOCK_USER_ID || "363903a2-e9ca-4143-b426-1117049204eb",
    name: process.env.MOCK_USER_NAME || "Srivastava, Surya (ESI)",
  },
  s3: {
    bucket: process.env.S3_BUCKET || "agentic-data-validate-tranform-files",
    region: process.env.S3_REGION || "eu-west-3",
  },
};
