# 🤖 AI Email Sender - MERN Stack Application

A full-stack MERN application that generates professional emails using AI and sends them to recipients.

## Features

- ✨ AI-powered email generation using Groq API
- 📝 Editable email content before sending
- 📧 Send emails to multiple recipients
- 🎨 Modern, responsive UI design
- 🔒 Secure email configuration

## Tech Stack

- **Frontend**: React.js with modern CSS
- **Backend**: Node.js with Express.js
- **AI Integration**: Groq API (Llama 3 model)
- **Email Service**: Nodemailer with Gmail
- **Styling**: Custom CSS with gradients and animations

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### 2. Environment Configuration

Create a `.env` file in the root directory:

```env
# Groq API Configuration
GROQ_API_KEY=your_groq_api_key_here

# Email Configuration (Gmail)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password_here

# Server Configuration
PORT=5000
```

### 3. Get Required API Keys

#### Groq API Key:
1. Visit [Groq Console](https://console.groq.com/)
2. Sign up/Login
3. Generate an API key
4. Add it to your `.env` file

#### Gmail App Password:
1. Enable 2-Factor Authentication on your Gmail account
2. Go to Google Account settings
3. Generate an App Password for "Mail"
4. Use this password in your `.env` file

### 4. Run the Application

```bash
# Start both backend and frontend
npm run dev

# Or run separately:
# Backend only: npm run server
# Frontend only: npm run client
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## How to Use

1. **Enter Recipients**: Add email addresses separated by commas
2. **Write Prompt**: Describe the type of email you want to generate
3. **Generate Email**: Click "Generate Email" to create AI-powered content
4. **Edit Email**: Modify the generated subject and body as needed
5. **Send Email**: Click "Send Email" to deliver to recipients

## API Endpoints

- `GET /` - Health check
- `POST /api/generate-email` - Generate email using AI
- `POST /api/send-email` - Send email to recipients
- `GET /api/health` - API health status

## Project Structure

```
ai-email-sender/
├── client/                 # React frontend
│   ├── src/
│   │   ├── App.js         # Main component
│   │   ├── App.css        # Styling
│   │   └── index.js       # Entry point
│   └── package.json
├── server.js              # Express backend
├── package.json           # Backend dependencies
├── .env.example          # Environment template
└── README.md             # This file
```

## Security Notes

- Never commit your `.env` file
- Use App Passwords for Gmail, not your main password
- Keep your Groq API key secure
- Consider rate limiting for production use

## Troubleshooting

### Common Issues:

1. **Email sending fails**: Check Gmail App Password and 2FA settings
2. **AI generation fails**: Verify Groq API key is correct
3. **CORS errors**: Ensure backend is running on port 5000
4. **Dependencies issues**: Delete node_modules and reinstall

### Support:

If you encounter issues, check:
- All environment variables are set correctly
- Both frontend and backend servers are running
- Network connectivity for API calls

## License

MIT License - Feel free to use this project for learning and development.

---

**Built with ❤️ using MERN Stack and Groq AI**
