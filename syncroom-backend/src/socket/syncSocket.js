module.exports = (io) => {
  io.on('connection', (socket) => {
    // Playback sync events
    socket.on('sync:play', ({ roomCode, timestamp, userId }) => {
      socket.to(roomCode).emit('sync:play', { timestamp, userId });
    });

    socket.on('sync:pause', ({ roomCode, timestamp, userId }) => {
      socket.to(roomCode).emit('sync:pause', { timestamp, userId });
    });

    socket.on('sync:seek', ({ roomCode, timestamp, userId }) => {
      socket.to(roomCode).emit('sync:seek', { timestamp, userId });
    });

    socket.on('sync:source-change', ({ roomCode, source, userId }) => {
      socket.to(roomCode).emit('sync:source-change', { source, userId });
    });

    socket.on('sync:speed-change', ({ roomCode, speed, userId }) => {
      socket.to(roomCode).emit('sync:speed-change', { speed, userId });
    });

    socket.on('sync:timestamp-check', ({ roomCode, timestamp, userId }) => {
      socket.to(roomCode).emit('sync:timestamp-check', { timestamp, userId });
    });

    socket.on('sync:resync', ({ roomCode, timestamp, userId }) => {
      socket.to(roomCode).emit('sync:resync', { timestamp, userId });
    });

    socket.on('sync:buffer-start', ({ roomCode, userId }) => {
      socket.to(roomCode).emit('sync:buffer-start', { userId });
    });

    socket.on('sync:buffer-end', ({ roomCode, userId }) => {
      socket.to(roomCode).emit('sync:buffer-end', { userId });
    });
  });
};
