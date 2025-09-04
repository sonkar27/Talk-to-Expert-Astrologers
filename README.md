# 🔮 AstroConnect - Astrological Consultation Platform

A beautiful, modern web application for connecting users with professional astrologers for personalized consultations, readings, and cosmic guidance.

## ✨ Features

### 🌟 **Core Features**
- **Expert Astrologer Profiles** - Browse and select from experienced astrologers
- **Multiple Service Types** - Chat, voice calls, video sessions, and detailed reports  
- **Real-time Chat** - Instant messaging with astrologers using Socket.io
- **Secure Payments** - Stripe integration for safe transactions
- **User Profiles** - Manage personal information and birth details for accurate readings
- **Session Booking** - Schedule consultations with preferred astrologers
- **Admin Dashboard** - Manage astrologers and platform settings

### 🎨 **Design Features**
- **Mystical Theme** - Beautiful cosmic design with gradient backgrounds
- **Responsive Layout** - Works perfectly on all devices
- **Smooth Navigation** - Context-aware back buttons and intuitive flow
- **Modern UI** - Clean cards, beautiful forms, and consistent styling
- **Accessibility** - Screen reader friendly and keyboard navigation

### 🔧 **Technical Features**
- **React + Vite** - Fast development and optimized builds
- **Node.js Backend** - Express server with SQLite database
- **Real-time Communication** - Socket.io for live chat functionality
- **Authentication** - JWT-based secure user authentication
- **API Integration** - RESTful API design with organized routes

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd astro
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the application**
   ```bash
   npm run dev:full
   ```
   This command starts both the frontend (port 5173) and backend (port 3001) concurrently.

4. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3001/api

## 📁 Project Structure

```
astro/
├── src/                    # Frontend React application
│   ├── components/         # Reusable UI components
│   ├── pages/             # Main application pages
│   ├── services/          # API service layer
│   └── assets/            # Static assets
├── server/                # Backend Node.js application
│   ├── routes/            # API route handlers
│   ├── database/          # Database initialization
│   └── index.js           # Server entry point
├── public/                # Static public files
└── package.json           # Project dependencies
```

## 🛠 Available Scripts

- `npm run dev` - Start frontend development server
- `npm run server` - Start backend server
- `npm run dev:full` - Start both frontend and backend
- `npm run build` - Build production frontend
- `npm run preview` - Preview production build

## 🔑 Key Components

### Frontend
- **Home** - Landing page with hero, services, and astrologers
- **Services** - Detailed service offerings with booking options
- **Booking** - Session scheduling with astrologer selection
- **Profile** - User account management and birth information
- **Chat** - Real-time messaging interface
- **Admin** - Platform management dashboard

### Backend
- **Authentication** - JWT-based user auth system
- **User Management** - Profile and preference handling
- **Booking System** - Session scheduling and management
- **Chat System** - Real-time messaging with Socket.io
- **Payment Processing** - Stripe integration for transactions

## 🎯 Environment Variables

Create a `.env` file in the root directory:

```env
# Server Configuration
PORT=3001
NODE_ENV=development

# Database
DATABASE_URL=./server/database/astro.db

# JWT Secret
JWT_SECRET=your-secret-key

# Stripe Configuration (for payments)
STRIPE_SECRET_KEY=your-stripe-secret-key
STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key
```

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy the 'dist' folder
```

### Backend (Railway/Heroku)
- Set environment variables
- Deploy the root directory
- Use `npm run server` as start command

## 🛡 Security Features

- JWT authentication with secure token handling
- Input validation and sanitization
- CORS configuration for cross-origin requests
- Secure payment processing with Stripe
- Protected routes and middleware

## 🎨 Customization

The application uses a beautiful cosmic theme that can be customized in:
- `src/index.css` - Global styles and theme variables
- `tailwind.config.js` - Tailwind CSS configuration
- Custom CSS classes for mystical effects and animations

## 📱 Mobile Responsive

The application is fully responsive and provides an excellent user experience across:
- Desktop computers
- Tablets
- Mobile phones
- All screen sizes and orientations

## 🔮 Future Enhancements

- Push notifications for session reminders
- Advanced astrologer filtering and search
- Calendar integration for scheduling
- Email notifications and confirmations
- Advanced reporting and analytics
- Mobile app development

## 📧 Support

For support and questions, please contact: contact@astroconnect.com

## 📄 License

This project is licensed under the MIT License.

---

**Built with ❤️ and ✨ cosmic energy**
