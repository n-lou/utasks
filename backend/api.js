import express from 'express'
import cookieParser from 'cookie-parser'
import mongoose from 'mongoose'
import cors from 'cors'

import userRoutes from './routes/userRoutes.js'
import authRoutes from './routes/authRoutes.js'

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

// Mount the user routes at the /api/users path
app.use('/api/users', userRoutes)
// Mount the authentication routes at the /api/auth path
app.use('/api/auth', authRoutes)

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
