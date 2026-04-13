import express from 'express'
import cookieParser from 'cookie-parser'
import mongoose from 'mongoose'
import cors from 'cors'
import { Server } from 'socket.io'
import http from 'http'

import authRoutes from './routes/authRoutes.js'
import boardsRoutes from './routes/boardsRoutes.js'
import listsRoutes from './routes/listsRoutes.js'
import cardsRoutes from './routes/cardsRoutes.js'

// Create an instance of the Express application
const app = express()
const server = http.createServer(app)
const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173',
    credentials: true,
  },
})

app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  }),
)
app.use(express.json())
app.use(cookieParser())
app.use(express.static('public'))

// Mount the authentication routes at the /api/auth path
app.use('/api/auth', authRoutes)
// Mount the board routes at the /api/boards path
app.use('/api/boards', boardsRoutes)
// Mount the list routes at the /api/lists path
app.use('/api/lists', listsRoutes)
// Mount the card routes at the /api/cards path
app.use('/api/cards', cardsRoutes)

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'This route does not exist',
  })
})

// Health check endpoint to verify that the server is running
app.get('/api/health', (req, res) => {
  res.status(200).json('Healthy')
})

// Socket.IO connection handler
io.on('connection', (socket) => {
  socket.on('join', (username) => {
    socket.username = username
    io.emit('join', {
      username,
      timestamp: new Date().toISOString(),
    })
  })
  socket.on('sendMsg', (msg) => {
    const messageData = {
      username: socket.username,
      message: msg,
      timestamp: new Date().toISOString(),
    }
    io.emit('receiveMsg', messageData)
  })

  socket.on('leave', () => {
    if (socket.username) {
      io.emit('leave', {
        username: socket.username,
        timestamp: new Date().toISOString(),
      })
    }
  })
})

// Start the database connection and then start the server
startDatabase()
  .then(() => {
    console.log('Database started')
  })
  .catch((err) => {
    console.log(err)
  })

// Function to start the database connection using Mongoose
async function startDatabase() {
  await mongoose.connect('mongodb://localhost:27017/utasks')
}

// Start the server on port 3000
const PORT = 3000
server.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`)
})
