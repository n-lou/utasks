import express from 'express'
import { login, logout, register } from '../controllers/authController.js'

// Create a new router instance
const router = express.Router()

// Route for login
router.post('/login', login)
// Route for logout
router.post('/logout', logout)
// Route for registration
router.post('/register', register)

export default router
