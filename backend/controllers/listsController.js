import List from '../models/List.js'
import Board from '../models/Board.js'
import Card from '../models/Card.js'
import crypto from 'crypto'

// Function to create a list for a user
export const createList = async (req, res) => {
  try {
    // Validate that the request body contains both name and userId
    if (!req.body || !req.body.name || !req.body.boardId || req.body.position === undefined)
      return res.status(400).json({
        success: false,
        message: 'Name and boardId are required',
      })

    // Extract the required fields from the request body
    const { name, boardId, position } = req.body

    // Find the board in the database by ID
    const board = await Board.findOne({ id: boardId }).select('-_id -__v').exec()

    // If the board does not exist, return an error response
    if (!board) return res.status(404).json({ message: 'Board does not exist' })

    // Create a new list instance with the provided name, description and userId
    const newList = new List({
      id: crypto.randomUUID(),
      name: name,
      boardId: boardId,
      position: position,
    })

    // Save the new list to the database
    await newList.save()

    // Send the list data in the response
    res.status(201).json({
      success: true,
      message: 'New list created successfully',
      data: {
        id: newList.id,
        name: newList.name,
        boardId: newList.boardId,
        position: newList.position,
      },
    })
  } catch (error) {
    // Handle any unexpected errors and return a user-friendly message
    res.status(500).json({
      success: false,
      message: 'An error occurred during list creation. Please try again.',
    })
  }
}

// Function to get a list by ID
export const getList = async (req, res) => {
  try {
    // Get the list ID from the request parameters
    const { listId } = req.params

    // Find the list in the database by ID
    const list = await List.findOne({ id: listId }).select('-_id -__v').exec()

    // If the list does not exist, return an error response
    if (!list) return res.status(404).json({ message: 'List does not exist' })

    // Send the list data in the response
    res.status(200).json({
      success: true,
      message: 'List retrieved successfully',
      data: list,
    })
  } catch (error) {
    // Handle any unexpected errors and return a user-friendly message
    res.status(500).json({
      success: false,
      message: 'An error occurred during list retrieval. Please try again.',
    })
  }
}

// Function to update a list by ID
export const updateList = async (req, res) => {
  try {
    // Get the list ID from the request parameters
    const { listId } = req.params

    // Find the list in the database by ID
    const list = await List.findOne({ id: listId }).exec()

    // If the list does not exist, return an error response
    if (!list) return res.status(404).json({ message: 'List does not exist' })

    // Extract the new name and position from the request body
    const { name, position } = req.body

    // Update the list's name and position if they are provided in the request body
    if (name) list.name = name
    if (position !== undefined) list.position = position

    // Save the updated list to the database
    await list.save()

    // Send the updated list data in the response
    res.status(200).json({
      success: true,
      message: 'List updated successfully',
      data: {
        id: list.id,
        name: list.name,
        boardId: list.boardId,
        position: list.position,
      },
    })
  } catch (error) {
    // Handle any unexpected errors and return a user-friendly message
    res.status(500).json({
      success: false,
      message: 'An error occurred during list retrieval. Please try again.',
    })
  }
}

// Function to delete a list by ID
export const deleteList = async (req, res) => {
  try {
    // Get the list ID from the request parameters
    const { listId } = req.params

    // Find the list in the database by ID
    const list = await List.findOne({ id: listId }).exec()

    // If the list does not exist, return an error response
    if (!list) return res.status(404).json({ message: 'List does not exist' })

    // Save the updated list to the database
    await list.deleteOne()

    // Find all cards in the database that belong to the list and delete them
    const listCards = await Card.find({ listId: listId }).exec()
    for (const card of listCards) {
      await card.deleteOne()
    }

    // Send the updated list data in the response
    res.status(200).json({
      success: true,
      message: 'List deleted successfully',
    })
  } catch (error) {
    // Handle any unexpected errors and return a user-friendly message
    res.status(500).json({
      success: false,
      message: 'An error occurred during list retrieval. Please try again.',
    })
  }
}

// Function to get all lists for a specific board
export const getBoardLists = async (req, res) => {
  try {
    // Get the board ID from the request parameters
    const { boardId } = req.params

    // Find the board in the database by ID
    const board = await Board.find({ id: boardId }).select('-_id -__v').exec()

    // If the board does not exist, return an error response
    if (!board) return res.status(404).json({ message: 'Board does not exist' })

    // Find all lists in the database that belong to the board
    const lists = await List.find({ boardId: boardId }).select('-_id -__v').exec()

    // Send the lists data in the response
    res.status(200).json({
      success: true,
      message: 'Board lists retrieved successfully',
      data: lists,
    })
  } catch (error) {
    // Handle any unexpected errors and return a user-friendly message
    res.status(500).json({
      success: false,
      message: 'An error occurred during lists retrieval. Please try again.',
    })
  }
}
