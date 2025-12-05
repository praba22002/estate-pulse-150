# Express Backend Service

A Node.js Express backend service with MongoDB integration using Mongoose.

## Features

- Express.js web framework
- MongoDB with Mongoose ODM
- CORS enabled
- Environment configuration with dotenv
- Error handling middleware
- Graceful shutdown handling
- Request logging
- Health check endpoint

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- MongoDB (local installation or cloud service)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd express-backend-service
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Update the `.env` file with your configuration:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/express-backend
NODE_ENV=development
```

### Running the Application

#### Development mode (with auto-restart):
```bash
npm run dev
```

#### Production mode:
```bash
npm start
```

### Health Check

Once the server is running, you can check its status:
```bash
curl http://localhost:3000/health
```

## Project Structure

```
src/
├── controllers/     # Route controllers
├── middleware/      # Custom middleware
├── models/         # Mongoose models
├── routes/         # Express routes
└── web.js         # Main application file
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 3000 |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/express-backend |
| NODE_ENV | Environment mode | development |

## API Endpoints

### Health Check
- `GET /health` - Returns server status

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.