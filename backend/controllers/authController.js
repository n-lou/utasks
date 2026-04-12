import User from '../models/User.js'
import crypto from 'crypto'
import bcrypt from 'bcrypt'
import { tokens } from '../data/sessionStore.js'

// Function to generate a random token using crypto
function generateToken() {
  return crypto.randomBytes(32).toString('hex')
}

// Login function to authenticate a user
export const login = async (req, res) => {
  try {
    // Validate that the request body contains both username and password
    if (!req.body || !req.body.username || !req.body.password)
      return res.status(400).json({
        success: false,
        message: 'Username and password are required',
      })

    // Extract the username and password from the request body
    const { username, password } = req.body

    // Find the user in the database by username
    const user = await User.findOne({ username: username }).select('-_id -__v').exec()

    // If the user does not exist, return an error response
    if (!user) return res.status(404).json({ message: 'Incorrect credentials' })

    // Compare the input password with the stored hash
    const isMatch = await bcrypt.compare(password, user.password)

    // If the password does not match, return an error response
    if (!isMatch) return res.status(404).json({ message: 'Incorrect credentials' })

    // Generate a token for the user
    const generatedToken = generateToken()

    // Store the token in the session store with the user ID as the value
    tokens.set(generatedToken, user.id)

    // Send the token and the user data without the password in the response
    res.status(200).json({
      token: generatedToken,
      success: true,
      message: 'Authentication successful',
      data: {
        id: user.id,
        username: user.username,
      },
    })
  } catch (error) {
    // Handle any unexpected errors and return a user-friendly message
    res.status(500).json({
      success: false,
      message: 'An error occurred during authentication. Please try again.',
    })
  }
}

export const logout = async (req, res) => {
  try {
    let token = undefined
    // Check Authorization header for token
    if (req.headers.authorization) {
      token = req.headers.authorization.replace('Bearer ', '')
    }

    // Remove the token from the session store to invalidate it
    if (token) tokens.delete(token)

    // Clear the authToken cookie by setting it to an empty value and expiring it immediately
    res.status(200).json({
      success: true,
      message: 'Logout successful',
    })
  } catch (error) {
    // Handle any unexpected errors and return a user-friendly message
    res.status(500).json({
      success: false,
      message: 'An error occurred during logout. Please try again.',
    })
  }
}

// Register function to create a new user
export const register = async (req, res) => {
  try {
    // Validate that the request body contains both username and password
    if (!req.body || !req.body.username || !req.body.password)
      return res.status(400).json({
        success: false,
        message: 'Username and password required',
      })

    // Extract the username and password from the request body
    const { username, password } = req.body

    // Check if the username already exists in the database
    const user = await User.findOne({ username: username }).select('-_id -password -__v').exec()
    if (user)
      return res.status(409).json({
        success: false,
        message: 'Username already taken',
      })

    // Hash the password before saving it to the database
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    // Create a new user instance with the provided username and hashed password
    const newUser = new User({
      id: crypto.randomUUID(),
      username: username,
      password: hashedPassword,
    })
    // Save the new user to the database
    await newUser.save()

    // Generate a token for the new user
    const generatedToken = generateToken()

    // Store the token in the session store with the user ID as the value
    tokens.set(generatedToken, newUser.id)

    //Send the token and the user data without the password in the response
    res.status(201).json({
      token: generatedToken,
      success: true,
      message: 'Registration successful',
      data: {
        id: newUser.id,
        username: newUser.username,
      },
    })
  } catch (error) {
    // Handle any unexpected errors and return a user-friendly message
    res.status(500).json({
      success: false,
      message: 'An error occurred during registration. Please try again.',
    })
  }
}

export const tokenInfo = async (req, res) => {
  try {
    let token = undefined
    // Check Authorization header for token
    if (req.headers.authorization) {
      token = req.headers.authorization.replace('Bearer ', '')
    }

    // If no token is found, return an error response
    if (!token) return res.status(401).json({ success: false, message: 'No token provided' })

    // Retrieve the user ID associated with the token from the session store
    const userId = tokens.get(token)

    // If the token is invalid or expired, return an error response
    if (!userId) return res.status(401).json({ success: false, message: 'Invalid token' })

    // Find the user in the database
    const user = await User.findOne({ id: userId }).select('-_id -password -__v').exec()

    // If the user does not exist, return an error response
    if (!user) return res.status(404).json({ success: false, message: 'User not found' })

    // Send the user data without the password in the response
    res.status(200).json({
      success: true,
      message: 'Token info retrieved successfully',
      data: user,
    })
  } catch (error) {
    // Handle any unexpected errors and return a user-friendly message
    res.status(500).json({
      success: false,
      message: 'An error occurred while retrieving token info. Please try again.',
    })
  }
}
