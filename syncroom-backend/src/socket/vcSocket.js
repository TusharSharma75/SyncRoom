module.exports = (io) => {
  io.on('connection', (socket) => {
    // WebRTC signaling
    socket.on('webrtc:offer', ({ roomCode, offer, to }) => {
      socket.to(to).emit('webrtc:offer', {
        offer,
        from: socket.id
      });
    });

    socket.on('webrtc:answer', ({ roomCode, answer, to }) => {
      socket.to(to).emit('webrtc:answer', {
        answer,
        from: socket.id
      });
    });

    socket.on('webrtc:ice-candidate', ({ roomCode, candidate, to }) => {
      socket.to(to).emit('webrtc:ice-candidate', {
        candidate,
        from: socket.id
      });
    });

    socket.on('webrtc:user-muted', ({ roomCode, userId, isMuted }) => {
      socket.to(roomCode).emit('webrtc:user-muted', { userId, isMuted });
    });

    socket.on('webrtc:user-video-off', ({ roomCode, userId, isVideoOff }) => {
      socket.to(roomCode).emit('webrtc:user-video-off', { userId, isVideoOff });
    });

    socket.on('webrtc:screen-share-start', ({ roomCode, userId }) => {
      socket.to(roomCode).emit('webrtc:screen-share-start', { userId });
    });

    socket.on('webrtc:screen-share-stop', ({ roomCode, userId }) => {
      socket.to(roomCode).emit('webrtc:screen-share-stop', { userId });
    });
  });
};
