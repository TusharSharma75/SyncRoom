import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { 
  Mic, 
  MicOff, 
  Video, 
  VideoOff, 
  PhoneOff, 
  MonitorUp,
  MonitorX,
  MessageSquare,
  MoreVertical,
  Copy,
  LogOut
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useRoomStore } from '@/store/roomStore';
import { socketService } from '@/services/socket';
import { useWebRTC } from '@/hooks/useWebRTC';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const Room = () => {
  const { roomCode } = useParams<{ roomCode: string }>();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { setCurrentRoom, setIsHost, clearRoom } = useRoomStore();
  
  const [participants, setParticipants] = useState<Array<{ id: string; name: string; stream?: MediaStream }>>([]);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ id: string; text: string; sender: string; isMe: boolean }>>([]);
  const [newMessage, setNewMessage] = useState('');
  
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const {
    localStream,
    isMuted,
    isVideoOff,
    isScreenSharing,
    getLocalStream,
    toggleMute,
    toggleVideo,
    startScreenShare,
    stopScreenShare,
    disconnect,
  } = useWebRTC();

  useEffect(() => {
    if (!roomCode) return;

    // Initialize room
    setCurrentRoom({
      code: roomCode,
      name: `Room ${roomCode}`,
      host: user?.id || '',
      maxParticipants: 10,
      isPrivate: false,
      isLocked: false,
      participants: [],
      createdAt: new Date().toISOString(),
    });
    setIsHost(true);

    // Connect socket
    socketService.connect();
    socketService.joinRoom(roomCode, user?.id, user?.username);

    // Get local stream
    getLocalStream(true, true);

    // Socket listeners
    socketService.onUserJoined((data) => {
      toast.info(`${data.guestName || 'Someone'} joined the room`);
      setParticipants((prev) => [...prev, { id: data.socketId, name: data.guestName || 'Guest' }]);
    });

    socketService.onUserLeft((data) => {
      setParticipants((prev) => prev.filter((p) => p.id !== data.socketId));
    });

    socketService.onMessage((msg) => {
      setMessages((prev) => [...prev, {
        id: msg.id,
        text: msg.message,
        sender: msg.username,
        isMe: msg.userId === user?.id,
      }]);
    });

    return () => {
      socketService.leaveRoom(roomCode, user?.id);
      socketService.disconnect();
      disconnect();
      clearRoom();
    };
  }, [roomCode, user, setCurrentRoom, setIsHost, clearRoom, getLocalStream, disconnect]);

  useEffect(() => {
    if (localVideoRef.current && localStream) {
      localVideoRef.current.srcObject = localStream;
    }
  }, [localStream]);

  const handleLeaveRoom = () => {
    disconnect();
    navigate('/');
    toast.success('Left the room');
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(roomCode || '');
    toast.success('Room code copied');
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() && roomCode) {
      socketService.sendMessage(roomCode, newMessage, user?.id || '', user?.username || 'Guest');
      setNewMessage('');
    }
  };

  const getGridClass = () => {
    const total = participants.length + 1;
    if (total === 1) return 'grid-cols-1';
    if (total === 2) return 'grid-cols-2';
    if (total <= 4) return 'grid-cols-2';
    return 'grid-cols-3';
  };

  return (
    <div className="h-screen bg-syncroom-bg-primary flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between p-4 glass">
        <div className="flex items-center gap-4">
          <h1 className="text-lg font-semibold text-white">Room {roomCode}</h1>
          <Button
            variant="ghost"
            size="sm"
            className="text-syncroom-text-secondary"
            onClick={handleCopyCode}
          >
            <Copy className="w-4 h-4 mr-1" />
            Copy Code
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className={isChatOpen ? 'text-syncroom-accent-purple' : 'text-syncroom-text-secondary'}
            onClick={() => setIsChatOpen(!isChatOpen)}
          >
            <MessageSquare className="w-5 h-5" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="text-syncroom-text-secondary">
                <MoreVertical className="w-5 h-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-syncroom-bg-card border-white/10">
              <DropdownMenuItem onClick={handleLeaveRoom} className="text-red-500">
                <LogOut className="w-4 h-4 mr-2" />
                Leave Room
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Video Grid */}
        <div className={`flex-1 p-4 ${isChatOpen ? 'hidden lg:block' : ''}`}>
          <div className={`grid ${getGridClass()} gap-4 h-full`}>
            {/* Local Video */}
            <div className="relative bg-syncroom-bg-secondary rounded-2xl overflow-hidden">
              <video
                ref={localVideoRef}
                autoPlay
                muted
                playsInline
                className={`w-full h-full object-cover ${isVideoOff ? 'hidden' : ''}`}
              />
              {isVideoOff && (
                <div className="absolute inset-0 flex items-center justify-center bg-syncroom-bg-secondary">
                  <div className="w-20 h-20 rounded-full bg-syncroom-accent-purple/20 flex items-center justify-center">
                    <span className="text-2xl font-bold text-syncroom-accent-purple">
                      {user?.username?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                </div>
              )}
              <div className="absolute bottom-4 left-4 flex items-center gap-2">
                <span className="text-sm text-white bg-black/50 px-2 py-1 rounded">
                  {user?.username} (You)
                </span>
                {isMuted && <MicOff className="w-4 h-4 text-red-500" />}
              </div>
            </div>

            {/* Remote Videos */}
            {participants.map((participant) => (
              <div
                key={participant.id}
                className="relative bg-syncroom-bg-secondary rounded-2xl overflow-hidden"
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-syncroom-accent-cyan/20 flex items-center justify-center">
                    <span className="text-2xl font-bold text-syncroom-accent-cyan">
                      {participant.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4">
                  <span className="text-sm text-white bg-black/50 px-2 py-1 rounded">
                    {participant.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Panel */}
        {isChatOpen && (
          <div className="w-full lg:w-80 bg-syncroom-bg-card border-l border-white/10 flex flex-col">
            <div className="p-4 border-b border-white/10">
              <h3 className="font-semibold text-white">Chat</h3>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`${msg.isMe ? 'text-right' : 'text-left'}`}
                >
                  <p className="text-xs text-syncroom-text-secondary mb-1">{msg.sender}</p>
                  <span
                    className={`inline-block px-3 py-2 rounded-lg text-sm ${
                      msg.isMe
                        ? 'bg-syncroom-accent-purple text-white'
                        : 'bg-syncroom-bg-secondary text-white'
                    }`}
                  >
                    {msg.text}
                  </span>
                </div>
              ))}
            </div>
            <form onSubmit={handleSendMessage} className="p-4 border-t border-white/10">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 bg-syncroom-bg-secondary border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-syncroom-accent-purple"
                />
                <Button type="submit" size="sm" className="gradient-purple">
                  Send
                </Button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="p-4 glass">
        <div className="flex items-center justify-center gap-4">
          <Button
            variant={isMuted ? 'destructive' : 'secondary'}
            size="icon"
            className="w-12 h-12 rounded-full"
            onClick={toggleMute}
          >
            {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </Button>
          
          <Button
            variant={isVideoOff ? 'destructive' : 'secondary'}
            size="icon"
            className="w-12 h-12 rounded-full"
            onClick={toggleVideo}
          >
            {isVideoOff ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
          </Button>
          
          <Button
            variant={isScreenSharing ? 'default' : 'secondary'}
            size="icon"
            className={`w-12 h-12 rounded-full ${isScreenSharing ? 'gradient-purple' : ''}`}
            onClick={isScreenSharing ? stopScreenShare : startScreenShare}
          >
            {isScreenSharing ? <MonitorX className="w-5 h-5" /> : <MonitorUp className="w-5 h-5" />}
          </Button>
          
          <Button
            variant="destructive"
            size="icon"
            className="w-12 h-12 rounded-full"
            onClick={handleLeaveRoom}
          >
            <PhoneOff className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Room;
