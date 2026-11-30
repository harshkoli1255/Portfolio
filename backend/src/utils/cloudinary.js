const crypto = require('node:crypto');
const fs = require('node:fs');

function getCloudinaryConfig() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME || process.env.CLOUDINARY_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY || process.env.CLOUDINARY_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET || process.env.CLOUDINARY_SECRET;

  if (cloudName && apiKey && apiSecret) {
    return {
      cloudName: cloudName.trim(),
      apiKey: apiKey.trim(),
      apiSecret: apiSecret.trim(),
    };
  }

  const rawUrl = process.env.CLOUDINARY_URL || '';
  const match = rawUrl.match(/^cloudinary:\/\/([^:]+):([^@]+)@(.+)$/);
  if (match) {
    return {
      apiKey: match[1],
      apiSecret: match[2],
      cloudName: match[3].trim(),
    };
  }

  return null;
}

function isCloudinaryConfigured() {
  return Boolean(getCloudinaryConfig());
}

async function uploadFileToCloudinary(
  filePath,
  { folder = 'portfolio', resourceType = 'auto', mimeType = 'application/octet-stream', originalName = 'asset' } = {}
) {
  const cfg = getCloudinaryConfig();
  if (!cfg) {
    throw new Error('Cloudinary environment variables are not configured');
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const paramsToSign = `folder=${folder}&timestamp=${timestamp}`;
  const signature = crypto
    .createHash('sha1')
    .update(paramsToSign + cfg.apiSecret)
    .digest('hex');

  const buffer = fs.readFileSync(filePath);
  const blob = new Blob([buffer], { type: mimeType });

  const form = new FormData();
  form.append('file', blob, originalName);
  form.append('api_key', cfg.apiKey);
  form.append('timestamp', String(timestamp));
  form.append('folder', folder);
  form.append('signature', signature);

  const endpoint = `https://api.cloudinary.com/v1_1/${cfg.cloudName}/${resourceType}/upload`;
  const response = await fetch(endpoint, { method: 'POST', body: form });
  const data = await response.json();

  if (!response.ok || !data?.secure_url) {
    throw new Error(data?.error?.message || `Cloudinary upload failed (${response.status})`);
  }

  return {
    url: data.secure_url,
    publicId: data.public_id,
    bytes: data.bytes,
    width: data.width,
    height: data.height,
  };
}

module.exports = {
  isCloudinaryConfigured,
  uploadFileToCloudinary,
};
