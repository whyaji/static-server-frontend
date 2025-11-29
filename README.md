# Static Server Frontend

A simple Express.js server to serve static files from a React frontend build directory.

## Description

This project serves static files from the `frontend/dist/` directory, which should contain the built React application. It includes support for client-side routing and can be run with PM2 for production deployments.

## Installation

```bash
npm install
```

## Usage

### Development

Run the server in development mode:

```bash
npm run dev
# or
npm start
```

The server will start on port 3000 (or the port specified in the `PORT` environment variable).

### Production with PM2

Start the application with PM2:

```bash
npm run pm2:start
```

Other PM2 commands:

```bash
npm run pm2:stop      # Stop the application
npm run pm2:restart   # Restart the application
npm run pm2:delete    # Delete the PM2 process
npm run pm2:logs      # View application logs
```

## Environment Variables

- `PORT` - Port number for the server (default: 3000)

Example:

```bash
PORT=8080 npm start
```

## Project Structure

```
.
├── frontend/
│   └── dist/          # React build output directory
├── index.js           # Express server entry point
├── ecosystem.config.js # PM2 configuration
└── package.json
```

## Requirements

- Node.js
- Express.js (v5.1.0+)
- PM2 (optional, for production deployment)

## License

ISC

