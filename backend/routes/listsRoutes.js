import express from 'express'
import {
  createList,
  getList,
  updateList,
  deleteList,
  getUserLists,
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
router.get('/user/:userId', authorize, getUserLists)

export default router
