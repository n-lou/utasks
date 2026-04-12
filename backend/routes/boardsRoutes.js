import express from 'express'
import {
  createBoard,
  getBoard,
  updateBoard,
  deleteBoard,
  getUserBoards,
} from '../controllers/boardsController.js'
import { authorize } from '../middleware/authorize.js'

// Create a new router instance
const router = express.Router()

// Route for creating a board
router.post('/', authorize, createBoard)
// Route for getting a board
router.get('/:boardId', authorize, getBoard)
// Route for updating a board
router.put('/:boardId', authorize, updateBoard)
// Route for deleting a board
router.delete('/:boardId', authorize, deleteBoard)
// Route for getting user boards
router.get('/user/:userId', authorize, getUserBoards)

export default router
