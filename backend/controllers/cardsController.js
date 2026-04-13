import Card from '../models/Card.js'
import List from '../models/List.js'
import crypto from 'crypto'

// Function to create a card for a user
export const createCard = async (req, res) => {
  try {
    // Validate that the request body contains every required field for creating a card
    if (
      !req.body ||
      !req.body.title ||
      !req.body.dueDate ||
      !req.body.priority ||
      !req.body.listId ||
      req.body.position === undefined
    )
      return res.status(400).json({
        success: false,
        message: 'Title, dueDate, priority, position and listId are required',
      })

    // Extract the title, description, dueDate, priority and listId from the request body
    const { title, description, dueDate, priority, listId, position } = req.body

    // Find the list in the database by ID
    const list = await List.findOne({ id: listId }).select('-_id -__v').exec()

    // If the list does not exist, return an error response
    if (!list) return res.status(404).json({ message: 'List does not exist' })

    // Create a new card instance with the provided name, description and userId
    const newCard = new Card({
      id: crypto.randomUUID(),
      title: title,
      description: description,
      dueDate: dueDate,
      priority: priority,
      isCompleted: false,
      listId: listId,
      position: position,
    })

    // Save the new card to the database
    await newCard.save()

    // Send the card data in the response
    res.status(201).json({
      success: true,
      message: 'New card created successfully',
      data: {
        id: newCard.id,
        title: newCard.title,
        description: newCard.description,
        dueDate: newCard.dueDate,
        priority: newCard.priority,
        completed: newCard.isCompleted,
        listId: newCard.listId,
        position: newCard.position,
      },
    })
  } catch (error) {
    // Handle any unexpected errors and return a user-friendly message
    res.status(500).json({
      success: false,
      message: 'An error occurred during card creation. Please try again.',
    })
  }
}

// Function to get a card by ID
export const getCard = async (req, res) => {
  try {
    // Get the card ID from the request parameters
    const { cardId } = req.params

    // Find the card in the database by ID
    const card = await Card.findOne({ id: cardId }).select('-_id -__v').exec()

    // If the card does not exist, return an error response
    if (!card) return res.status(404).json({ message: 'Card does not exist' })

    // Send the card data in the response
    res.status(200).json({
      success: true,
      message: 'Card retrieved successfully',
      data: card,
    })
  } catch (error) {
    // Handle any unexpected errors and return a user-friendly message
    res.status(500).json({
      success: false,
      message: 'An error occurred during card retrieval. Please try again.',
    })
  }
}

// Function to update a card by ID
export const updateCard = async (req, res) => {
  try {
    // Get the card ID from the request parameters
    const { cardId } = req.params

    // Find the card in the database by ID
    const card = await Card.findOne({ id: cardId }).exec()

    // If the card does not exist, return an error response
    if (!card) return res.status(404).json({ message: 'Card does not exist' })

    // Extract the title, description, dueDate, priority and listId from the request body
    const { title, description, dueDate, priority, isCompleted, listId, position } = req.body

    // Update the card's title, description, dueDate, priority and listId if they are provided in the request body
    if (title) card.title = title
    if (description) card.description = description
    if (dueDate) card.dueDate = dueDate
    if (priority) card.priority = priority
    if (listId) card.listId = listId
    if (isCompleted !== undefined) card.isCompleted = isCompleted
    if (position !== undefined) card.position = position

    // Save the updated card to the database
    await card.save()

    // Send the updated card data in the response
    res.status(200).json({
      success: true,
      message: 'Card updated successfully',
      data: {
        id: card.id,
        title: card.title,
        description: card.description,
        dueDate: card.dueDate,
        priority: card.priority,
        isCompleted: card.isCompleted,
        listId: card.listId,
        position: card.position,
      },
    })
  } catch (error) {
    // Handle any unexpected errors and return a user-friendly message
    res.status(500).json({
      success: false,
      message: 'An error occurred during card retrieval. Please try again.',
    })
  }
}

// Function to delete a card by ID
export const deleteCard = async (req, res) => {
  try {
    // Get the card ID from the request parameters
    const { cardId } = req.params

    // Find the card in the database by ID
    const card = await Card.findOne({ id: cardId }).exec()

    // If the card does not exist, return an error response
    if (!card) return res.status(404).json({ message: 'Card does not exist' })

    // Save the updated card to the database
    await card.deleteOne()

    // Send the updated card data in the response
    res.status(200).json({
      success: true,
      message: 'Card deleted successfully',
    })
  } catch (error) {
    // Handle any unexpected errors and return a user-friendly message
    res.status(500).json({
      success: false,
      message: 'An error occurred during card retrieval. Please try again.',
    })
  }
}

// Function to get all cards for a specific list
export const getListCards = async (req, res) => {
  try {
    // Get the list ID from the request parameters
    const { listId } = req.params

    // Find the list in the database by ID
    const list = await List.find({ id: listId }).select('-_id -__v').exec()

    // If the list does not exist, return an error response
    if (!list) return res.status(404).json({ message: 'List does not exist' })

    // Find all cards in the database that belong to the list
    const cards = await Card.find({ listId: listId }).select('-_id -__v').exec()

    // Send the cards data in the response
    res.status(200).json({
      success: true,
      message: 'List cards retrieved successfully',
      data: cards,
    })
  } catch (error) {
    // Handle any unexpected errors and return a user-friendly message
    res.status(500).json({
      success: false,
      message: 'An error occurred during cards retrieval. Please try again.',
    })
  }
}
