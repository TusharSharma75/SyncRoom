require('dotenv').config();

const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const helmet = require('helmet');
const mongoose = require('mongoose');

const app = express();

const server = http.createServer(app);

const io = socketIo(server, {

cors: {

origin: process.env.CLIENT_URL || "*",

methods: ["GET","POST"]

}

});


// Middleware

app.use(

helmet({

contentSecurityPolicy:false

})

);

app.use(

cors({

origin: process.env.CLIENT_URL || "*"

})

);

app.use(express.json());


// MongoDB connection

if(process.env.MONGODB_URI){

mongoose.connect(

process.env.MONGODB_URI

)

.then(()=>{

console.log("✅ MongoDB Connected");

})

.catch(err=>{

console.warn("⚠️ MongoDB failed:",err.message);

});

}else{

console.warn(

"⚠️ No MONGODB_URI set"

);

}


// Routes

app.use(

'/api/auth',

require('./routes/authRoutes')

);

app.use(

'/api/rooms',

require('./routes/roomRoutes')

);

app.use(

'/api/movies',

require('./routes/movieRoutes')

);

app.use(

'/api/users',

require('./routes/userRoutes')

);


// Socket handlers

require('./socket/roomSocket')(io);

require('./socket/syncSocket')(io);

require('./socket/chatSocket')(io);

require('./socket/vcSocket')(io);


// Health check

app.get('/health',(req,res)=>{

res.json({

status:'OK',

db:

mongoose.connection.readyState===1

? 'connected'

: 'disconnected'

});

});


const PORT=

process.env.PORT || 5000;


server.listen(PORT,()=>{

console.log(

`🚀 SyncRoom Server running on port ${PORT}`

);

console.log(

"📡 Socket.IO ready"

);

});


module.exports={

app,
server,
io

};