import express from 'express';
import axios from 'axios';
import nodemailer from 'nodemailer';

const app = express();
app.use(express.json({ limit: '50mb' }));

// Recipient and sender come from configuration; the route mails the files
// a signed-in user asked to share with the address they supplied.
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: 587,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

app.post('/api/v1/share-files', async (req, res) => {
  const { fileUrls, recipient } = req.body;
  if (!fileUrls || !Array.isArray(fileUrls)) {
    return res.status(400).json({ error: 'fileUrls required' });
  }

  const attachments = [];
  for (const url of fileUrls) {
    const response = await axios.get(url, { responseType: 'arraybuffer' });
    attachments.push({
      filename: url.split('/').pop() || 'file.csv',
      content: Buffer.from(response.data),
    });
  }

  const info = await transporter.sendMail({
    from: process.env.SMTP_USER,
    to: recipient,
    subject: 'Shared files',
    attachments,
  });
  res.json({ success: true, messageId: info.messageId });
});

app.listen(3001);
