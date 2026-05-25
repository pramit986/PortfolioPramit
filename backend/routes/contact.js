const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');

// ── POST /api/contact ──
router.post('/', async (req, res) => {
  const { name, email, subject, message } = req.body;

  // Validation
  if (!name || !email || !subject || !message) {
    return res.status(400).json({
      success: false,
      error: 'All fields are required: name, email, subject, message.',
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, error: 'Invalid email address.' });
  }

  try {
    // Configure transporter (uses Gmail by default — update .env)
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,  // Use an App Password, not your real password
      },
    });

    const mailOptions = {
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `[Portfolio] ${subject} — from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #00f5ff; border-bottom: 2px solid #00f5ff; padding-bottom: 10px;">
            New Portfolio Message 📩
          </h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px; font-weight: bold; color: #666; width: 120px;">Name:</td>
              <td style="padding: 10px;">${name}</td>
            </tr>
            <tr style="background: #f9f9f9;">
              <td style="padding: 10px; font-weight: bold; color: #666;">Email:</td>
              <td style="padding: 10px;"><a href="mailto:${email}">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; color: #666;">Subject:</td>
              <td style="padding: 10px;">${subject}</td>
            </tr>
            <tr style="background: #f9f9f9;">
              <td style="padding: 10px; font-weight: bold; color: #666; vertical-align: top;">Message:</td>
              <td style="padding: 10px; white-space: pre-wrap;">${message}</td>
            </tr>
          </table>
          <p style="color: #999; font-size: 12px; margin-top: 20px;">
            Sent from your portfolio contact form at ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
          </p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    console.log(`[Contact] Message received from ${name} <${email}>`);
    res.status(200).json({
      success: true,
      message: 'Your message has been sent successfully! Pramit will get back to you soon.',
    });

  } catch (error) {
    console.error('[Contact] Failed to send email:', error.message);
    // Still return success to the user even if email fails in dev
    if (process.env.NODE_ENV === 'development') {
      console.log('[Contact] Dev mode — logging message instead:');
      console.log({ name, email, subject, message });
      return res.status(200).json({
        success: true,
        message: 'Message received (dev mode — email not sent).',
      });
    }
    res.status(500).json({ success: false, error: 'Failed to send message. Please try again later.' });
  }
});

module.exports = router;
