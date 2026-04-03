// server.js
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public')); // Папка для фронтенду

io.on('connection', (socket) => {
    console.log('Користувач підключився:', socket.id);

    // Приєднання до конкретної кімнати
    socket.on('join-room', (roomId, userName) => {
        socket.join(roomId);
        socket.userName = userName;
        console.log(`${userName} зайшов у кімнату: ${roomId}`);
    });

    // Отримання та розсилка координат
    socket.on('send-location', (data) => {
        // data = { roomId, lat, lng }
        io.to(data.roomId).emit('update-location', {
            id: socket.id,
            userName: socket.userName,
            lat: data.lat,
            lng: data.lng
        });
    });

    socket.on('disconnect', () => {
        io.emit('user-disconnected', socket.id);
    });
});

server.listen(3000, () => console.log('Сервер запущено на http://localhost:3000'));