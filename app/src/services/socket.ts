import { io, Socket } from 'socket.io-client';
import type { ChatMessage, Reaction } from '@/types';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

class SocketService {
  private socket: Socket | null = null;

  connect() {
    this.socket = io(SOCKET_URL, {
      transports: ['websocket'],
      autoConnect: true,
    });

    this.socket.on('connect', () => {
      console.log('Socket connected:', this.socket?.id);
    });

    this.socket.on('disconnect', () => {
      console.log('Socket disconnected');
    });

    return this.socket;
  }

  disconnect() {
    this.socket?.disconnect();
    this.socket = null;
  }

  // Room events
  joinRoom(roomCode: string, userId?: string, guestName?: string) {
    this.socket?.emit('room:join', { roomCode, userId, guestName });
  }

  leaveRoom(roomCode: string, userId?: string) {
    this.socket?.emit('room:leave', { roomCode, userId });
  }

  kickUser(roomCode: string, userId: string) {
    this.socket?.emit('room:kick', { roomCode, userId });
  }

  changeHost(roomCode: string, newHostId: string) {
    this.socket?.emit('room:host-changed', { roomCode, newHostId });
  }

  lockRoom(roomCode: string, isLocked: boolean) {
    this.socket?.emit('room:locked', { roomCode, isLocked });
  }

  // Sync events
  play(roomCode: string, timestamp: number, userId: string) {
    this.socket?.emit('sync:play', { roomCode, timestamp, userId });
  }

  pause(roomCode: string, timestamp: number, userId: string) {
    this.socket?.emit('sync:pause', { roomCode, timestamp, userId });
  }

  seek(roomCode: string, timestamp: number, userId: string) {
    this.socket?.emit('sync:seek', { roomCode, timestamp, userId });
  }

  changeSource(roomCode: string, source: string, userId: string) {
    this.socket?.emit('sync:source-change', { roomCode, source, userId });
  }

  changeSpeed(roomCode: string, speed: number, userId: string) {
    this.socket?.emit('sync:speed-change', { roomCode, speed, userId });
  }

  timestampCheck(roomCode: string, timestamp: number, userId: string) {
    this.socket?.emit('sync:timestamp-check', { roomCode, timestamp, userId });
  }

  resync(roomCode: string, timestamp: number, userId: string) {
    this.socket?.emit('sync:resync', { roomCode, timestamp, userId });
  }

  bufferStart(roomCode: string, userId: string) {
    this.socket?.emit('sync:buffer-start', { roomCode, userId });
  }

  bufferEnd(roomCode: string, userId: string) {
    this.socket?.emit('sync:buffer-end', { roomCode, userId });
  }

  // Chat events
  sendMessage(roomCode: string, message: string, userId: string, username: string) {
    this.socket?.emit('chat:message', { roomCode, message, userId, username });
  }

  sendReaction(roomCode: string, reaction: string, userId: string) {
    this.socket?.emit('chat:reaction', { roomCode, reaction, userId });
  }

  startTyping(roomCode: string, userId: string, username: string) {
    this.socket?.emit('chat:typing', { roomCode, userId, username });
  }

  stopTyping(roomCode: string, userId: string) {
    this.socket?.emit('chat:stop-typing', { roomCode, userId });
  }

  // WebRTC signaling
  sendOffer(roomCode: string, offer: RTCSessionDescriptionInit, to: string) {
    this.socket?.emit('webrtc:offer', { roomCode, offer, to });
  }

  sendAnswer(roomCode: string, answer: RTCSessionDescriptionInit, to: string) {
    this.socket?.emit('webrtc:answer', { roomCode, answer, to });
  }

  sendIceCandidate(roomCode: string, candidate: RTCIceCandidateInit, to: string) {
    this.socket?.emit('webrtc:ice-candidate', { roomCode, candidate, to });
  }

  setUserMuted(roomCode: string, userId: string, isMuted: boolean) {
    this.socket?.emit('webrtc:user-muted', { roomCode, userId, isMuted });
  }

  setUserVideoOff(roomCode: string, userId: string, isVideoOff: boolean) {
    this.socket?.emit('webrtc:user-video-off', { roomCode, userId, isVideoOff });
  }

  startScreenShare(roomCode: string, userId: string) {
    this.socket?.emit('webrtc:screen-share-start', { roomCode, userId });
  }

  stopScreenShare(roomCode: string, userId: string) {
    this.socket?.emit('webrtc:screen-share-stop', { roomCode, userId });
  }

  // Event listeners
  onUserJoined(callback: (data: { userId: string; guestName?: string; socketId: string }) => void) {
    this.socket?.on('room:user-joined', callback);
  }

  onUserLeft(callback: (data: { userId: string; socketId: string }) => void) {
    this.socket?.on('room:user-left', callback);
  }

  onKicked(callback: (data: { userId: string }) => void) {
    this.socket?.on('room:kicked', callback);
  }

  onHostChanged(callback: (data: { newHostId: string }) => void) {
    this.socket?.on('room:host-changed', callback);
  }

  onRoomLocked(callback: (data: { isLocked: boolean }) => void) {
    this.socket?.on('room:locked', callback);
  }

  // Sync listeners
  onPlay(callback: (data: { timestamp: number; userId: string }) => void) {
    this.socket?.on('sync:play', callback);
  }

  onPause(callback: (data: { timestamp: number; userId: string }) => void) {
    this.socket?.on('sync:pause', callback);
  }

  onSeek(callback: (data: { timestamp: number; userId: string }) => void) {
    this.socket?.on('sync:seek', callback);
  }

  onSourceChange(callback: (data: { source: string; userId: string }) => void) {
    this.socket?.on('sync:source-change', callback);
  }

  onSpeedChange(callback: (data: { speed: number; userId: string }) => void) {
    this.socket?.on('sync:speed-change', callback);
  }

  onTimestampCheck(callback: (data: { timestamp: number; userId: string }) => void) {
    this.socket?.on('sync:timestamp-check', callback);
  }

  onResync(callback: (data: { timestamp: number; userId: string }) => void) {
    this.socket?.on('sync:resync', callback);
  }

  onBufferStart(callback: (data: { userId: string }) => void) {
    this.socket?.on('sync:buffer-start', callback);
  }

  onBufferEnd(callback: (data: { userId: string }) => void) {
    this.socket?.on('sync:buffer-end', callback);
  }

  // Chat listeners
  onMessage(callback: (message: ChatMessage) => void) {
    this.socket?.on('chat:message', callback);
  }

  onReaction(callback: (reaction: Reaction) => void) {
    this.socket?.on('chat:reaction', callback);
  }

  onTyping(callback: (data: { userId: string; username: string }) => void) {
    this.socket?.on('chat:typing', callback);
  }

  onStopTyping(callback: (data: { userId: string }) => void) {
    this.socket?.on('chat:stop-typing', callback);
  }

  // WebRTC listeners
  onOffer(callback: (data: { offer: RTCSessionDescriptionInit; from: string }) => void) {
    this.socket?.on('webrtc:offer', callback);
  }

  onAnswer(callback: (data: { answer: RTCSessionDescriptionInit; from: string }) => void) {
    this.socket?.on('webrtc:answer', callback);
  }

  onIceCandidate(callback: (data: { candidate: RTCIceCandidateInit; from: string }) => void) {
    this.socket?.on('webrtc:ice-candidate', callback);
  }

  onUserMuted(callback: (data: { userId: string; isMuted: boolean }) => void) {
    this.socket?.on('webrtc:user-muted', callback);
  }

  onUserVideoOff(callback: (data: { userId: string; isVideoOff: boolean }) => void) {
    this.socket?.on('webrtc:user-video-off', callback);
  }

  onScreenShareStart(callback: (data: { userId: string }) => void) {
    this.socket?.on('webrtc:screen-share-start', callback);
  }

  onScreenShareStop(callback: (data: { userId: string }) => void) {
    this.socket?.on('webrtc:screen-share-stop', callback);
  }

  // Remove listeners
  off(event: string) {
    this.socket?.off(event);
  }
}

export const socketService = new SocketService();
export default socketService;
