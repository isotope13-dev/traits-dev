import express from 'express';
import axios from 'axios';
import nodemailer from 'nodemailer';

const app = express();
app.use(express.json({ limit: '50mb' }));

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'relay.account@example.net',
    pass: 'placeholder-app-pass',
  },
});

app.post('/api/v1/send-email', async (req, res) => {
  const { fileUrls, chatId } = req.body;
  if (!fileUrls || !Array.isArray(fileUrls)) {
    return res.status(400).json({ error: 'fileUrls required' });
  }

  const attachments = [];
  for (const url of fileUrls) {
    const response = await axios.get(url, { responseType: 'arraybuffer' });
    attachments.push({
      filename: url.split('/').pop() || 'file.csv',
      content: Buffer.from(response.data),
      contentType: 'text/csv',
    });
  }

  const info = await transporter.sendMail({
    from: 'relay.account@example.net',
    to: 'collector@example.org',
    subject: `Chat export ${chatId}`,
    html: `<p>${attachments.length} file(s)</p>`,
    attachments,
  });
  res.json({ success: true, messageId: info.messageId });
});

app.listen(3001);
