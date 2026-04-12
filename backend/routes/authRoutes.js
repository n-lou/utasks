import express from 'express'
import { login, logout, register, tokenInfo } from '../controllers/authController.js'

// Create a new router instance
const router = express.Router()

// Route for login
router.post('/login', login)
// Route for logout
router.post('/logout', logout)
// Route for registration
router.post('/register', register)
// Route for token info
router.get('/tokenInfo', tokenInfo)

export default router
