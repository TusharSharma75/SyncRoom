import { useState,useEffect } from 'react'

import { useParams,useNavigate,useSearchParams } from 'react-router-dom'

import { Button } from '@/components/ui/button'

import { toast } from 'sonner'

import {

Play,
Pause,
Volume2,
VolumeX,
MessageSquare,
Users,
LogOut,
Smile,
Send,
ExternalLink,
Film

} from 'lucide-react'

import { useAuthStore } from '@/store/authStore'

import { usePlayerStore } from '@/store/playerStore'

import { useChatStore } from '@/store/chatStore'

import { socketService } from '@/services/socket'

import { formatTime } from '@/utils/formatTime'

const REACTIONS=['👍','❤️','😂','😮','🔥','👏']

const getSources=(movieId:string)=>[

{
label:'VidSrc',
url:`https://vidsrc.xyz/embed/movie?tmdb=${movieId}`
},

{
label:'VidSrc Backup',
url:`https://vidsrc.to/embed/movie/${movieId}`
},

{
label:'2Embed',
url:`https://www.2embed.cc/embed/${movieId}`
},

{
label:'SuperEmbed',
url:`https://multiembed.mov/directstream.php?video_id=${movieId}&tmdb=1`
},

{
label:'EmbedSu',
url:`https://embed.su/embed/movie/${movieId}`
}

]

const WatchParty=()=>{

const {roomCode}=useParams()

const navigate=useNavigate()

const [searchParams]=useSearchParams()

const {user}=useAuthStore()

const {

isPlaying,
currentTime,
duration,
isMuted,
setPlaying,
setCurrentTime,
setMuted

}=usePlayerStore()

const {messages,addMessage}=useChatStore()

const [isChatOpen,setIsChatOpen]=useState<boolean>(true)

const [newMessage,setNewMessage]=useState<string>('')

const [showReactions,setShowReactions]=useState<boolean>(false)

const participants=1

const [sources,setSources]=useState<
{label:string,url:string}[]
>([])

const [selectedSource,setSelectedSource]=
useState<number>(0)

const movieId=searchParams.get('movie')

useEffect(()=>{

if(!roomCode)return

if(movieId){

setSources(
getSources(movieId)
)

}

socketService.connect()

socketService.joinRoom(

roomCode,
user?.id,
user?.username

)

socketService.onPlay(data=>{

setPlaying(true)

setCurrentTime(data.timestamp)

})

socketService.onPause(data=>{

setPlaying(false)

setCurrentTime(data.timestamp)

})

socketService.onSeek(data=>{

setCurrentTime(data.timestamp)

})

socketService.onMessage(msg=>{

addMessage(msg)

})

return()=>{

socketService.leaveRoom(

roomCode,
user?.id

)

socketService.disconnect()

}

},[
roomCode,
movieId,
user,
addMessage,
setPlaying,
setCurrentTime
])

const openPlayer=(index?:number)=>{

const i=index??selectedSource

const url=sources[i]?.url

if(!url)return

window.open(url,'_blank')

toast.success(
`Opening ${sources[i].label}`
)

}

const handlePlayPause=()=>{

if(!roomCode)return

if(isPlaying){

socketService.pause(

roomCode,
currentTime,
user?.id||''

)

}else{

socketService.play(

roomCode,
currentTime,
user?.id||''

)

}

setPlaying(!isPlaying)

}

const handleSeek=(
e:React.ChangeEvent<HTMLInputElement>
)=>{

const time=parseFloat(e.target.value)

setCurrentTime(time)

if(roomCode){

socketService.seek(

roomCode,
time,
user?.id||''

)

}

}

const handleSendMessage=(
e:React.FormEvent
)=>{

e.preventDefault()

if(!newMessage.trim())return

socketService.sendMessage(

roomCode||'',
newMessage,
user?.id||'',
user?.username||'Guest'

)

setNewMessage('')

}

const handleReaction=(reaction:string)=>{

socketService.sendReaction(

roomCode||'',
reaction,
user?.id||''

)

setShowReactions(false)

}

return(

<div className="h-screen flex flex-col bg-black">

<header className="flex justify-between p-3 border-b">

<h1 className="text-white">

Watch Party

</h1>

<div className="flex gap-2">

<div className="text-white flex items-center gap-1">

<Users size={16}/>

{participants}

</div>

<Button
size="icon"
onClick={()=>setIsChatOpen(
!isChatOpen
)}
>

<MessageSquare/>

</Button>

<Button
size="icon"
onClick={()=>navigate('/')}
>

<LogOut/>

</Button>

</div>

</header>

<div className="flex flex-1">

<div className="flex-1 flex flex-col">

<div className="flex-1 bg-gray-900 m-3 rounded-xl flex flex-col items-center justify-center gap-5">

{movieId ?(

<>

<h2 className="text-white text-xl">

Ready to watch

</h2>

<p className="text-gray-400">

Choose a source below

</p>

<Button

onClick={()=>openPlayer()}

className="bg-purple-600"

>

<ExternalLink className="mr-2"/>

Open Player

</Button>

</>

):(

<Button
onClick={()=>navigate('/browse')}
>

<Film className="mr-2"/>

Browse Movies

</Button>

)}

</div>

{movieId &&(

<div className="px-3">

<div className="flex gap-2 flex-wrap">

{sources.map((src,i)=>(

<Button

key={i}

variant={
selectedSource===i?
"default":
"outline"
}

onClick={()=>{

setSelectedSource(i)

openPlayer(i)

}}

>

{src.label}

</Button>

))}

</div>

<input

type="range"

min={0}

max={duration||100}

value={currentTime}

onChange={handleSeek}

className="w-full mt-3"

/>

<div className="flex justify-between mt-2">

<Button
onClick={handlePlayPause}
>

{isPlaying?
<Pause/>:
<Play/>
}

</Button>

<Button
onClick={()=>setMuted(
!isMuted
)}
>

{isMuted?
<VolumeX/>:
<Volume2/>
}

</Button>

<span className="text-white">

{formatTime(currentTime)}

</span>

<Button
onClick={()=>setShowReactions(
!showReactions
)}
>

<Smile/>

</Button>

</div>

{showReactions &&(

<div className="flex gap-2 mt-2">

{REACTIONS.map(r=>(

<Button

key={r}

onClick={()=>handleReaction(r)}

>

{r}

</Button>

))}

</div>

)}

</div>

)}

</div>

{isChatOpen &&(

<div className="w-72 border-l flex flex-col">

<div className="p-2 text-white">

Chat

</div>

<div className="flex-1 overflow-y-auto p-2">

{messages.map(msg=>(

<div key={msg.id}>

<b className="text-white">

{msg.username}

</b>

<p className="text-gray-300">

{msg.message}

</p>

</div>

))}

</div>

<form
onSubmit={handleSendMessage}
className="flex p-2 gap-2"
>

<input

value={newMessage}

onChange={e=>
setNewMessage(
e.target.value
)
}

className="flex-1"

/>

<Button>

<Send/>

</Button>

</form>

</div>

)}

</div>

</div>

)

}

export default WatchParty