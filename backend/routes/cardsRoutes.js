import express from 'express'
import {
  createCard,
  getCard,
  updateCard,
  deleteCard,
  getListCards,
} from '../controllers/cardsController.js'
import { authorize } from '../middleware/authorize.js'

// Create a new router instance
const router = express.Router()

// Route for creating a card
router.post('/', authorize, createCard)
// Route for getting a card
router.get('/:cardId', authorize, getCard)
// Route for updating a card
router.put('/:cardId', authorize, updateCard)
// Route for deleting a card
router.delete('/:cardId', authorize, deleteCard)
// Route for getting list cards
router.get('/list/:listId', authorize, getListCards)

export default router
