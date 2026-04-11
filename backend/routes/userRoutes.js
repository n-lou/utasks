import express from 'express'
import { getAllUsers, getUserById } from '../controllers/userController.js'
import { authorize } from '../middleware/authorize.js'

const router = express.Router()

router.get('/', authorize, getAllUsers)
router.get('/:id', authorize, getUserById)

export default router
