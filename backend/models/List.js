import mongoose from 'mongoose'

// Define the List schema
const listSchema = new mongoose.Schema({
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
  boardId: {
    type: String,
    required: true,
  },
  position: {
    type: Number,
    required: true,
  },
})

// Create the List model based on the schema
const List = mongoose.model('List', listSchema)

export default List
