module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('room:join', ({ roomCode, userId, guestName }) => {
      socket.join(roomCode);
      socket.to(roomCode).emit('room:user-joined', {
        userId,
        guestName,
        socketId: socket.id
      });
      console.log(`User ${userId || guestName} joined room ${roomCode}`);
    });

    socket.on('room:leave', ({ roomCode, userId }) => {
      socket.leave(roomCode);
      socket.to(roomCode).emit('room:user-left', {
        userId,
        socketId: socket.id
      });
      console.log(`User ${userId} left room ${roomCode}`);
    });

    socket.on('room:kick', ({ roomCode, userId }) => {
      socket.to(roomCode).emit('room:kicked', { userId });
    });

    socket.on('room:host-changed', ({ roomCode, newHostId }) => {
      socket.to(roomCode).emit('room:host-changed', { newHostId });
    });

    socket.on('room:locked', ({ roomCode, isLocked }) => {
      socket.to(roomCode).emit('room:locked', { isLocked });
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });
};
