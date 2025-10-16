# EcoLearn Platform

A comprehensive environmental education platform with gamification features, built as a full-stack solution.

## Architecture

- **Frontend**: React.js web application with responsive design
- **Backend**: Node.js/Express API with MongoDB database
- **Mobile**: React Native app for on-the-go learning
- **Analytics**: Real-time environmental impact tracking
- **Gamification**: Points, badges, levels, and leaderboards

## Features

### Core Functionality
- Interactive environmental challenges
- Progress tracking with eco-points
- Badge system for achievements
- Leaderboards and competitions
- Real-time analytics and reporting

### Environmental Impact Tracking
- CO2 reduction measurements
- Water conservation metrics
- Waste reduction statistics
- Biodiversity impact assessment

### Educational Content
- Structured lessons and modules
- Multimedia resources
- Quiz-based assessments
- Community forums

## Tech Stack

### Frontend
- React 18
- React Router for navigation
- Axios for API calls
- Chart.js for data visualization
- Leaflet for maps
- Socket.io for real-time updates
- Lucide React for icons

### Backend
- Node.js with Express
- MongoDB with Mongoose
- JWT for authentication
- Socket.io for real-time features
- Rate limiting and security middleware

### Mobile
- React Native with Expo
- Camera integration for challenge verification
- Location services for location-based challenges

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB
- Docker (optional)

### Installation

1. Clone the repository
```bash
git clone https://github.com/your-org/ecolearn-platform.git
cd ecolearn-platform
```

2. Install dependencies for each service
```bash
# Frontend
cd frontend
npm install

# Backend
cd ../backend
npm install

# Mobile (if using Expo)
cd ../mobile
npm install
```

3. Set up environment variables
```bash
# Backend .env
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/eco_edu
JWT_SECRET=your_secure_jwt_secret
FRONTEND_URL=http://localhost:3000
PORT=5000
```

4. Start MongoDB
```bash
mongod
```

5. Run the services
```bash
# Backend
cd backend
npm start

# Frontend
cd ../frontend
npm start

# Mobile
cd ../mobile
expo start
```

### Docker Deployment

```bash
docker-compose up --build
```

## API Documentation

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Challenges
- `GET /api/challenges` - Get all active challenges
- `POST /api/challenges/complete` - Complete a challenge

### Analytics
- `GET /api/analytics/user` - Get user analytics
- `GET /api/analytics/school/:schoolId` - Get school analytics

## Database Schema

### User Model
- Personal information
- Eco-points and level
- Completed challenges and lessons
- Earned badges

### Challenge Model
- Challenge details and requirements
- Environmental impact metrics
- Verification methods

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

This project is licensed under the MIT License.
