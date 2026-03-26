import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import { toast } from 'sonner';

import {
ArrowLeft,
Tv,
Search,
Heart,
Play,
Radio,
Film,
Music,
Newspaper,
Gamepad2,
X,
Wifi,
ExternalLink

} from 'lucide-react';

type Channel={

id:string;
name:string;
category:string;
language:string;
logo:string;
url:string;

}

const SAMPLE_CHANNELS:Channel[]=[

{
id:'1',
name:'DW News',
category:'News',
language:'English',
logo:'🌍',
url:'https://www.youtube.com/embed/live_stream?channel=UCknLrEdhRCp1aegoMqRaCZg&autoplay=1'
},

{
id:'2',
name:'Al Jazeera',
category:'News',
language:'English',
logo:'📡',
url:'https://www.youtube.com/embed/live_stream?channel=UCNye-wNBqNL5ZzHSJj3l8Bg&autoplay=1'
},

{
id:'3',
name:'France 24 EN',
category:'News',
language:'English',
logo:'🗼',
url:'https://www.youtube.com/embed/live_stream?channel=UCQfwfsi5VrQ8yKZ-UWmAoBg&autoplay=1'
},

{
id:'4',
name:'Euronews',
category:'News',
language:'English',
logo:'🇪🇺',
url:'https://www.youtube.com/embed/live_stream?channel=UCg2PjnuX_rFRFTm5Ya9WFHA&autoplay=1'
},

{
id:'5',
name:'Sky News',
category:'News',
language:'English',
logo:'☁️',
url:'https://www.youtube.com/embed/live_stream?channel=UCoMdktPbSTixAyNGwb-UYkQ&autoplay=1'
},

{
id:'6',
name:'NASA TV',
category:'Documentary',
language:'English',
logo:'🚀',
url:'https://www.youtube.com/embed/live_stream?channel=UCLA_DiR1FfKNvjuUpBHmylQ&autoplay=1'
},

{
id:'7',
name:'NHK World',
category:'News',
language:'English',
logo:'🇯🇵',
url:'https://www.youtube.com/embed/live_stream?channel=UC6miMFHNSzBdB4dBtMOigjA&autoplay=1'
},

{
id:'8',
name:'CGTN',
category:'News',
language:'English',
logo:'🐉',
url:'https://www.youtube.com/embed/live_stream?channel=UCKmDSMkWOvLt0J4wgMUQTMA&autoplay=1'
},

{
id:'9',
name:'Times Now',
category:'News',
language:'Hindi',
logo:'🇮🇳',
url:'https://www.youtube.com/embed/live_stream?channel=UC5NBJJCGBgu6BwLAAWiDHFg&autoplay=1'
},

{
id:'10',
name:'Aaj Tak',
category:'News',
language:'Hindi',
logo:'📺',
url:'https://www.youtube.com/embed/live_stream?channel=UCt4t-jeY85JegMlZ-bsR2DQ&autoplay=1'
},

{
id:'11',
name:'Republic TV',
category:'News',
language:'English',
logo:'🎙️',
url:'https://www.youtube.com/embed/live_stream?channel=UCMi5wDWwqzfJlqoqzCxCE8g&autoplay=1'
},

{
id:'12',
name:'NDTV',
category:'News',
language:'English',
logo:'📰',
url:'https://www.youtube.com/embed/live_stream?channel=UCZFMm1mMw0F81Z37aaEzTUA&autoplay=1'
},

{
id:'13',
name:'India TV',
category:'News',
language:'Hindi',
logo:'🌐',
url:'https://www.youtube.com/embed/live_stream?channel=UCrxPaVqmG6TgYQGLpQFq7oA&autoplay=1'
},

{
id:'14',
name:'Lofi Girl',
category:'Music',
language:'English',
logo:'🎵',
url:'https://www.youtube.com/embed/jfKfPfyJRdk?autoplay=1'
},

{
id:'15',
name:'Jazz Radio',
category:'Music',
language:'English',
logo:'🎷',
url:'https://www.youtube.com/embed/HuFYqnbVbzY?autoplay=1'
},

{
id:'16',
name:'NASA Hubble',
category:'Documentary',
language:'English',
logo:'🔭',
url:'https://www.youtube.com/embed/live_stream?channel=UCVTomc35agH1SM6kCKzwW_g&autoplay=1'
}

]

const CATEGORIES=[

{ id:'all', name:'All', icon:Tv },

{ id:'News', name:'News', icon:Newspaper },

{ id:'Sports', name:'Sports', icon:Radio },

{ id:'Entertainment', name:'Entertainment', icon:Film },

{ id:'Kids', name:'Kids', icon:Gamepad2 },

{ id:'Music', name:'Music', icon:Music },

{ id:'Documentary', name:'Documentary', icon:Tv }

]

const LiveTV=()=>{

const navigate=useNavigate();

const [filteredChannels,setFilteredChannels]=
useState<Channel[]>(SAMPLE_CHANNELS);

const [searchQuery,setSearchQuery]=
useState<string>('');

const [selectedCategory,setSelectedCategory]=
useState<string>('all');

const [favorites,setFavorites]=
useState<string[]>([]);

const [selectedChannel,setSelectedChannel]=
useState<Channel|null>(null);

useEffect(()=>{

let filtered=SAMPLE_CHANNELS;

if(selectedCategory!=='all'){

filtered=filtered.filter(

c=>c.category===selectedCategory

);

}

if(searchQuery){

filtered=filtered.filter(

c=>c.name
.toLowerCase()
.includes(
searchQuery.toLowerCase()
)

);

}

setFilteredChannels(filtered);

},[
selectedCategory,
searchQuery
]);

const toggleFavorite=(

id:string,
e:React.MouseEvent

)=>{

e.stopPropagation();

setFavorites(prev=>

prev.includes(id)
? prev.filter(f=>f!==id)
: [...prev,id]

);

toast.success(

favorites.includes(id)
? 'Removed from favorites'
: 'Added to favorites ❤️'

);

};

const handleWatch=(channel:Channel)=>{

setSelectedChannel(channel);

toast.success(

`Loading ${channel.name}`

);

};

return(

<div className="min-h-screen bg-syncroom-bg-primary">

<header className="sticky top-0 z-50 bg-syncroom-bg-secondary border-b">

<div className="max-w-7xl mx-auto px-4">

<div className="flex items-center justify-between h-16">

<div className="flex items-center gap-3">

<Button

variant="ghost"
size="icon"

onClick={()=>navigate('/')}

>

<ArrowLeft/>

</Button>

<div className="flex gap-2">

<Tv/>

<h1 className="text-white">

Live TV

</h1>

</div>

</div>

<div className="relative">

<Search className="absolute left-2 top-3"/>

<Input

placeholder="Search..."

value={searchQuery}

onChange={e=>
setSearchQuery(
e.target.value
)
}

/>

</div>

</div>

</div>

</header>

<main className="max-w-7xl mx-auto px-4 py-6">

{selectedChannel &&(

<div className="mb-8 rounded-xl overflow-hidden border bg-black">

<div className="p-3 flex justify-between">

<div className="flex gap-2">

<span>

{selectedChannel.logo}

</span>

<h2 className="text-white">

{selectedChannel.name}

</h2>

</div>

<Button

size="icon"

onClick={()=>setSelectedChannel(null)}

>

<X/>

</Button>

</div>

<div className="aspect-video">

<iframe

key={selectedChannel.id}

src={selectedChannel.url}

className="w-full h-full"

allowFullScreen

allow="autoplay; fullscreen; encrypted-media; picture-in-picture"

referrerPolicy="no-referrer"

loading="lazy"

/>

</div>

</div>

)}

<div className="grid grid-cols-2 md:grid-cols-4 gap-4">

{filteredChannels.map(ch=>(

<div

key={ch.id}

onClick={()=>handleWatch(ch)}

className="bg-gray-900 p-3 rounded cursor-pointer"

>

<div className="text-3xl">

{ch.logo}

</div>

<h3 className="text-white">

{ch.name}

</h3>

<p className="text-gray-400">

{ch.category}

</p>

</div>

))}

</div>

</main>

</div>

);

}

export default LiveTV;