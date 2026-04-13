import mongoose from 'mongoose'

// Define the Card schema
const cardSchema = new mongoose.Schema({
  id: {
    type: String,
    unique: true,
    required: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    trim: true,
    required: false,
  },
  dueDate: {
    type: Date,
    required: true,
  },
  priority: {
    type: Number,
    required: true,
  },
  isCompleted: {
    type: Boolean,
    required: true,
  },
  listId: {
    type: String,
    required: true,
  },
  position: {
    type: Number,
    required: true,
  },
})

// Create the Card model based on the schema
const Card = mongoose.model('Card', cardSchema)

export default Card
