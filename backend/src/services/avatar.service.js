const sharp = require("sharp");
const { S3Client, PutObjectCommand } = require("@aws-sdk/client-s3");
const { v4: uuid } = require("uuid");

const s3 = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

const COLORS = ["#6366F1", "#0EA5E9", "#10B981", "#F97316", "#EC4899"];

function getInitial(name) {
  return name?.trim()?.charAt(0)?.toUpperCase() || "U";
}

function getBgColor(name) {
  const charCode = name?.trim()?.charCodeAt(0) || 0;
  return COLORS[charCode % COLORS.length];
}

async function createDefaultAvatarBuffer(name) {
  const initial = getInitial(name);
  const bgColor = getBgColor(name);
//svg for image generation
  const svg = `
    <svg width="300" height="300" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="300" rx="150" fill="${bgColor}" />
      <text
        x="50%"
        y="52%"
        text-anchor="middle"
        dominant-baseline="middle"
        font-size="140"
        font-family="Arial"
        font-weight="700"
        fill="#FFFFFF"
      >${initial}</text>
    </svg>
  `;

  return sharp(Buffer.from(svg)).png().toBuffer();
}

async function uploadToS3({ buffer, key, contentType }) {
  await s3.send(
    new PutObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET,
      Key: key,
      Body: buffer,
      ContentType: contentType,
    })
  );

  return `https://${process.env.AWS_S3_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`;
}

async function uploadUserImage(file) {
  const key = `avatars/users/${uuid()}-${file.originalname}`;

  return uploadToS3({
    buffer: file.buffer,
    key,
    contentType: file.mimetype,
  });
}

async function createAndUploadDefaultAvatar(name) {
  const buffer = await createDefaultAvatarBuffer(name);
  const key = `avatars/default/${uuid()}.png`;

  return uploadToS3({
    buffer,
    key,
    contentType: "image/png",
  });
}

module.exports = {
  uploadUserImage,
  createAndUploadDefaultAvatar,
};