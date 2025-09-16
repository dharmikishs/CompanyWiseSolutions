# Sathyabama Placement Preparation Platform

A comprehensive platform for Sathyabama students to prepare for technical interviews with company-specific problem lists and an integrated IDE.

## 🚀 Features

- **Company-wise Problem Lists**: Curated problems from top tech companies
- **Integrated IDE**: Monaco Editor with syntax highlighting and auto-completion
- **Real-time Collaboration**: Socket.IO powered collaborative coding
- **User Authentication**: JWT-based authentication system
- **Progress Tracking**: Track your problem-solving progress
- **Leaderboard**: Compare your performance with peers
- **Responsive Design**: Works on desktop and mobile devices

## 📋 Comprehensive Company List

The platform now includes **40+ top tech companies** with their specific problem lists:

### Major Tech Companies
- **Amazon** - 150 problems (E-commerce, Cloud Computing)
- **Google** - 200 problems (Search, AI, Cloud)
- **Microsoft** - 120 problems (Software, Cloud)
- **Apple** - 80 problems (Consumer Electronics, Software)
- **Meta** - 180 problems (Social Media, AI)

### Social Media & Communication
- **Netflix** - 60 problems (Streaming, Content)
- **Uber** - 90 problems (Ride-sharing, Logistics)
- **Airbnb** - 70 problems (Marketplace, Travel)
- **LinkedIn** - 85 problems (Professional Networking)
- **Twitter** - 75 problems (Social Media)
- **Snapchat** - 50 problems (Social Media, AR)
- **Pinterest** - 40 problems (Social Media, Discovery)
- **Reddit** - 55 problems (Social News, Communities)
- **Discord** - 30 problems (Communication, Gaming)
- **Twitch** - 35 problems (Live Streaming, Gaming)

### Developer Tools & Platforms
- **GitHub** - 45 problems (Version Control, Developer Tools)
- **GitLab** - 30 problems (DevOps, CI/CD)
- **Atlassian** - 50 problems (Project Management, Developer Tools)
- **Docker** - 30 problems (Containerization)
- **Kubernetes** - 25 problems (Container Orchestration)

### Cloud & Infrastructure
- **VMware** - 45 problems (Virtualization, Cloud)
- **Databricks** - 40 problems (Data Engineering, AI)
- **Snowflake** - 35 problems (Data Warehouse, Cloud)
- **MongoDB** - 45 problems (NoSQL Database)
- **Redis** - 25 problems (In-Memory Database)
- **Elastic** - 30 problems (Search, Analytics)
- **Confluent** - 25 problems (Data Streaming)
- **HashiCorp** - 20 problems (Infrastructure as Code)

### Financial & Payment
- **Stripe** - 50 problems (Payment Processing)
- **Square** - 40 problems (Financial Services)
- **Palantir** - 60 problems (Data Analytics, Government)

### Enterprise Software
- **Adobe** - 65 problems (Creative Software)
- **Salesforce** - 55 problems (CRM, Cloud)
- **Oracle** - 95 problems (Database, Enterprise Software)
- **IBM** - 110 problems (Technology, Consulting)
- **Intel** - 70 problems (Semiconductors, Hardware)
- **Cisco** - 80 problems (Networking, Security)

### Content & Media
- **Spotify** - 65 problems (Music Streaming)
- **Dropbox** - 55 problems (File Storage, Collaboration)
- **Slack** - 45 problems (Team Communication)
- **Zoom** - 35 problems (Video Conferencing)

## 🛠️ Installation

### Prerequisites
- Node.js (v16 or higher)
- npm (v8 or higher)

### Quick Start (Windows)

1. **Clone and Setup**:
   ```bash
   git clone <repository-url>
   cd place
   ```

2. **Install Dependencies**:
   ```bash
   # Run the installation script
   install.bat
   ```

3. **Start the Application**:
   ```bash
   # Start both frontend and backend
   start.bat
   ```

### Manual Installation

1. **Install Frontend Dependencies**:
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Install Backend Dependencies**:
   ```bash
   cd server
   npm install --legacy-peer-deps
   cd ..
   ```

3. **Start Backend Server**:
   ```bash
   # Option 1: Use the script
   start-backend.bat
   
   # Option 2: Manual start
   cd server
   npm run dev
   ```

4. **Start Frontend** (in a new terminal):
   ```bash
   npm start
   ```

## 🌐 Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Documentation**: http://localhost:5000/api

## 📁 Project Structure

```
place/
├── src/                    # Frontend React components
│   ├── components/         # Reusable UI components
│   ├── pages/             # Page components
│   └── App.js             # Main app component
├── server/                # Backend Node.js server
│   ├── routes/            # API routes
│   └── server.js          # Express server
├── public/                # Static assets
├── package.json           # Frontend dependencies
└── README.md             # This file
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Companies
- `GET /api/companies` - Get all companies
- `GET /api/companies/:name` - Get specific company
- `GET /api/companies/:name/problems` - Get company problems
- `GET /api/companies/:name/stats` - Get company statistics

### Problems
- `GET /api/problems` - Get all problems
- `GET /api/problems/:id` - Get specific problem
- `POST /api/problems/:id/submit` - Submit solution

### Submissions
- `GET /api/submissions` - Get user submissions
- `POST /api/submissions` - Create new submission
- `GET /api/submissions/:id` - Get specific submission

## 🎯 How to Use

1. **Browse Companies**: Visit the Companies page to see all available companies
2. **Select a Company**: Click on any company to view its specific problems
3. **Filter Problems**: Use difficulty and category filters to find relevant problems
4. **Solve Problems**: Click "Solve" to open the integrated IDE
5. **Track Progress**: Monitor your progress in the Dashboard
6. **Compare Performance**: Check the Leaderboard to see how you rank

## 🔍 Problem Categories

Each company's problems are categorized by:
- **Difficulty**: Easy, Medium, Hard
- **Category**: Array, String, Tree, Graph, Dynamic Programming, System Design, etc.
- **Frequency**: Based on actual interview frequency

## 🚀 Getting Started with Problems

1. **Choose a Company**: Start with companies you're interested in
2. **Start with Easy Problems**: Build confidence with easier problems first
3. **Practice Regularly**: Solve 2-3 problems daily
4. **Review Solutions**: Understand different approaches and optimizations
5. **Track Progress**: Monitor your improvement over time

## 🛠️ Development

### Frontend Development
```bash
npm start          # Start development server
npm run build      # Build for production
npm test           # Run tests
```

### Backend Development
```bash
cd server
npm run dev        # Start development server with nodemon
npm test           # Run tests
```

## 📊 Features in Detail

### Company-wise Problems
- **40+ Companies**: Comprehensive list of top tech companies
- **Real Interview Data**: Problems based on actual interview questions
- **Difficulty Distribution**: Balanced mix of Easy, Medium, and Hard problems
- **Category Filtering**: Filter by problem type and difficulty

### Integrated IDE
- **Monaco Editor**: Same editor used in VS Code
- **Syntax Highlighting**: Support for multiple programming languages
- **Auto-completion**: Intelligent code suggestions
- **Real-time Collaboration**: Code together with peers
- **Code Execution**: Run and test your solutions

### User Experience
- **Responsive Design**: Works on all devices
- **Dark/Light Mode**: Toggle between themes
- **Progress Tracking**: Visual progress indicators
- **Performance Analytics**: Detailed performance metrics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:
1. Check the console for error messages
2. Ensure both frontend and backend are running
3. Verify all dependencies are installed
4. Check the API endpoints are accessible

## 🎉 Success Stories

Track your progress and celebrate milestones:
- First problem solved
- 10 problems completed
- First company mastered
- 100 problems milestone
- Interview success!

---

**Happy Coding! 🚀**

*Built with ❤️ for Sathyabama students* 