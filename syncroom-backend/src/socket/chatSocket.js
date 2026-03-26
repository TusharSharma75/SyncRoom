module.exports = (io) => {
  io.on('connection', (socket) => {
    socket.on('chat:message', ({ roomCode, message, userId, username }) => {
      io.to(roomCode).emit('chat:message', {
        id: Date.now().toString(),
        message,
        userId,
        username,
        timestamp: new Date().toISOString()
      });
    });

    socket.on('chat:reaction', ({ roomCode, reaction, userId }) => {
      socket.to(roomCode).emit('chat:reaction', {
        reaction,
        userId,
        timestamp: Date.now()
      });
    });

    socket.on('chat:typing', ({ roomCode, userId, username }) => {
      socket.to(roomCode).emit('chat:typing', { userId, username });
    });

    socket.on('chat:stop-typing', ({ roomCode, userId }) => {
      socket.to(roomCode).emit('chat:stop-typing', { userId });
    });
  });
};
