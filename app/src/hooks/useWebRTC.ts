import { useState, useRef, useCallback, useEffect } from 'react';

interface PeerConnection {
  id: string;
  connection: RTCPeerConnection;
  stream?: MediaStream;
}

export const useWebRTC = () => {
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [peers, setPeers] = useState<PeerConnection[]>([]);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  
  const localStreamRef = useRef<MediaStream | null>(null);
  const peersRef = useRef<PeerConnection[]>([]);

  const configuration: RTCConfiguration = {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
    ],
  };

  const getLocalStream = useCallback(async (video = true, audio = true) => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: video ? { width: 1280, height: 720 } : false,
        audio: audio ? { echoCancellation: true, noiseSuppression: true } : false,
      });
      
      setLocalStream(stream);
      localStreamRef.current = stream;
      return stream;
    } catch (error) {
      console.error('Error getting local stream:', error);
      throw error;
    }
  }, []);

  const createPeerConnection = useCallback((peerId: string) => {
    const connection = new RTCPeerConnection(configuration);
    
    const peer: PeerConnection = {
      id: peerId,
      connection,
    };

    connection.ontrack = (event) => {
      const [remoteStream] = event.streams;
      peer.stream = remoteStream;
      
      setPeers((prev) => {
        const existing = prev.find((p) => p.id === peerId);
        if (existing) {
          return prev.map((p) => (p.id === peerId ? peer : p));
        }
        return [...prev, peer];
      });
    };

    connection.onicecandidate = (event) => {
      if (event.candidate) {
        // Send ICE candidate through signaling server
      }
    };

    // Add local stream tracks
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach((track) => {
        if (localStreamRef.current) {
          connection.addTrack(track, localStreamRef.current);
        }
      });
    }

    peersRef.current.push(peer);
    return peer;
  }, []);

  const createOffer = useCallback(async (peerId: string) => {
    const peer = createPeerConnection(peerId);
    const offer = await peer.connection.createOffer();
    await peer.connection.setLocalDescription(offer);
    return offer;
  }, [createPeerConnection]);

  const createAnswer = useCallback(async (peerId: string, offer: RTCSessionDescriptionInit) => {
    const peer = createPeerConnection(peerId);
    await peer.connection.setRemoteDescription(offer);
    const answer = await peer.connection.createAnswer();
    await peer.connection.setLocalDescription(answer);
    return answer;
  }, [createPeerConnection]);

  const handleAnswer = useCallback(async (peerId: string, answer: RTCSessionDescriptionInit) => {
    const peer = peersRef.current.find((p) => p.id === peerId);
    if (peer) {
      await peer.connection.setRemoteDescription(answer);
    }
  }, []);

  const handleIceCandidate = useCallback(async (peerId: string, candidate: RTCIceCandidateInit) => {
    const peer = peersRef.current.find((p) => p.id === peerId);
    if (peer) {
      await peer.connection.addIceCandidate(new RTCIceCandidate(candidate));
    }
  }, []);

  const toggleMute = useCallback(() => {
    if (localStreamRef.current) {
      const audioTrack = localStreamRef.current.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        setIsMuted(!audioTrack.enabled);
      }
    }
  }, []);

  const toggleVideo = useCallback(() => {
    if (localStreamRef.current) {
      const videoTrack = localStreamRef.current.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        setIsVideoOff(!videoTrack.enabled);
      }
    }
  }, []);

  const startScreenShare = useCallback(async () => {
    try {
      const screenStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true,
      });

      // Replace video track in all peer connections
      peersRef.current.forEach((peer) => {
        const sender = peer.connection
          .getSenders()
          .find((s) => s.track?.kind === 'video');
        if (sender) {
          const screenTrack = screenStream.getVideoTracks()[0];
          sender.replaceTrack(screenTrack);
        }
      });

      screenStream.getVideoTracks()[0].onended = () => {
        stopScreenShare();
      };

      setIsScreenSharing(true);
    } catch (error) {
      console.error('Error starting screen share:', error);
    }
  }, []);

  const stopScreenShare = useCallback(async () => {
    if (localStreamRef.current) {
      peersRef.current.forEach((peer) => {
        const sender = peer.connection
          .getSenders()
          .find((s) => s.track?.kind === 'video');
        if (sender) {
          const videoTrack = localStreamRef.current?.getVideoTracks()[0];
          if (videoTrack) {
            sender.replaceTrack(videoTrack);
          }
        }
      });
    }
    setIsScreenSharing(false);
  }, []);

  const disconnect = useCallback(() => {
    peersRef.current.forEach((peer) => {
      peer.connection.close();
    });
    peersRef.current = [];
    
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach((track) => track.stop());
      localStreamRef.current = null;
    }
    
    setLocalStream(null);
    setPeers([]);
    setIsMuted(false);
    setIsVideoOff(false);
    setIsScreenSharing(false);
  }, []);

  useEffect(() => {
    return () => {
      disconnect();
    };
  }, [disconnect]);

  return {
    localStream,
    peers,
    isMuted,
    isVideoOff,
    isScreenSharing,
    getLocalStream,
    createOffer,
    createAnswer,
    handleAnswer,
    handleIceCandidate,
    toggleMute,
    toggleVideo,
    startScreenShare,
    stopScreenShare,
    disconnect,
  };
};

export default useWebRTC;
