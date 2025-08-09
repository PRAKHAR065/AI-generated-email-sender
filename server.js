const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const Groq = require('groq-sdk');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Initialize Groq client
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

// Email transporter configuration
const createTransporter = () => {
  return nodemailer.createTransporter({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'AI Email Sender API is running!' });
});

// Generate email using Groq AI
app.post('/api/generate-email', async (req, res) => {
  try {
    const { prompt } = req.body;
    
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You are a professional email writer. Generate a well-structured, professional email based on the user's prompt. Include a subject line and email body. Format your response as JSON with 'subject' and 'body' fields."
        },
        {
          role: "user",
          content: `Generate a professional email for: ${prompt}`
        }
      ],
      model: "llama3-8b-8192",
      temperature: 0.7,
      max_tokens: 1000
    });

    const response = completion.choices[0]?.message?.content;
    
    // Try to parse as JSON, fallback to plain text
    let emailContent;
    try {
      emailContent = JSON.parse(response);
    } catch (e) {
      // If not JSON, create structure from plain text
      const lines = response.split('\n');
      const subjectLine = lines.find(line => line.toLowerCase().includes('subject:'));
      const subject = subjectLine ? subjectLine.replace(/subject:\s*/i, '').trim() : 'Generated Email';
      const body = response.replace(subjectLine || '', '').trim();
      
      emailContent = {
        subject: subject,
        body: body
      };
    }

    res.json(emailContent);
  } catch (error) {
    console.error('Error generating email:', error);
    res.status(500).json({ error: 'Failed to generate email' });
  }
});

// Send email
app.post('/api/send-email', async (req, res) => {
  try {
    const { recipients, subject, body } = req.body;
    
    if (!recipients || !subject || !body) {
      return res.status(400).json({ error: 'Recipients, subject, and body are required' });
    }

    const transporter = createTransporter();
    
    // Verify transporter configuration
    await transporter.verify();
    
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: Array.isArray(recipients) ? recipients.join(',') : recipients,
      subject: subject,
      html: body.replace(/\n/g, '<br>')
    };

    const info = await transporter.sendMail(mailOptions);
    
    res.json({ 
      success: true, 
      message: 'Email sent successfully!',
      messageId: info.messageId 
    });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ error: 'Failed to send email' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Visit http://localhost:${PORT} to access the API`);
});

module.exports = app;
