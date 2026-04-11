import mongoose from 'mongoose'

// Define the User schema
const userSchema = new mongoose.Schema({
  id: {
    type: String,
    unique: true,
    required: true,
  },
  username: {
    type: String,
    unique: true,
    required: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
  },
})

// Create the User model based on the schema
const User = mongoose.model('User', userSchema)

export default User
