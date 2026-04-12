import express from 'express'
import {
  createList,
  getList,
  updateList,
  deleteList,
  getBoardLists,
} from '../controllers/listsController.js'
import { authorize } from '../middleware/authorize.js'

// Create a new router instance
const router = express.Router()

// Route for creating a list
router.post('/', authorize, createList)
// Route for getting a list
router.get('/:listId', authorize, getList)
// Route for updating a list
router.put('/:listId', authorize, updateList)
// Route for deleting a list
router.delete('/:listId', authorize, deleteList)
// Route for getting user lists
router.get('/board/:boardId', authorize, getBoardLists)

export default router
