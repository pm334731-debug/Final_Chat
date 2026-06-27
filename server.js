const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);

// Initialize Socket.io with the HTTP server
const io = new Server(server, {
    cors: {
        origin: "*", // Allows connections from everywhere
    }
});

// Serve frontend HTML/CSS/JS files automatically from the root folder
app.use(express.static(__dirname));

// Health check route (Crucial for Render deployments)
app.get('/health', (req, res) => {
    res.send('Server is alive and running!');
});

// Socket.io Connection Logic
io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // Listen for incoming packages and broadcast them to ALL connected clients
    socket.on('chat message', (dataPackage) => {
        io.emit('chat message', dataPackage);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

// Force binding to Render's environment port or default to 3000 locally
const PORT = process.env.PORT || 3000;

// CRITICAL: Must use 'server.listen', NOT 'app.listen' when using socket.io
server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});