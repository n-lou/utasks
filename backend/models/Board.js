import mongoose from 'mongoose'

// Define the Board schema
const boardSchema = new mongoose.Schema({
  id: {
    type: String,
    unique: true,
    required: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: false,
    trim: true,
  },
  userId: {
    type: String,
    required: true,
  },
})

// Create the Board model based on the schema
const Board = mongoose.model('Board', boardSchema)

export default Board
