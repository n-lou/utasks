import express from 'express'
import cookieParser from 'cookie-parser'
import mongoose from 'mongoose'
import cors from 'cors'

import authRoutes from './routes/authRoutes.js'
import boardsRoutes from './routes/boardsRoutes.js'
import listsRoutes from './routes/listsRoutes.js'
import cardsRoutes from './routes/cardsRoutes.js'

// Create an instance of the Express application
const app = express()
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
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`)
})
