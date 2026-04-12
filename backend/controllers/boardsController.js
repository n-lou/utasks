import Board from '../models/Board.js'
import List from '../models/List.js'
import Card from '../models/Card.js'
import User from '../models/User.js'
import crypto from 'crypto'

// Function to create a board for a user
export const createBoard = async (req, res) => {
  try {
    // Validate that the request body contains both name and userId
    if (!req.body || !req.body.name || !req.body.userId)
      return res.status(400).json({
        success: false,
        message: 'Name and userId are required',
      })

    // Extract the name, description and userId from the request body
    const { name, description = '', userId } = req.body

    // Find the user in the database by ID
    const user = await User.findOne({ id: userId }).select('-_id -password -__v').exec()

    // If the user does not exist, return an error response
    if (!user) return res.status(404).json({ message: 'User does not exist' })

    // Create a new board instance with the provided name, description and userId
    const newBoard = new Board({
      id: crypto.randomUUID(),
      name: name,
      description: description,
      userId: userId,
    })

    // Save the new board to the database
    await newBoard.save()

    // Send the board data in the response
    res.status(201).json({
      success: true,
      message: 'New board created successfully',
      data: {
        id: newBoard.id,
        name: newBoard.name,
        description: newBoard.description,
        userId: newBoard.userId,
      },
    })
  } catch (error) {
    // Handle any unexpected errors and return a user-friendly message
    res.status(500).json({
      success: false,
      message: 'An error occurred during board creation. Please try again.',
    })
  }
}

// Function to get a board by ID
export const getBoard = async (req, res) => {
  try {
    // Get the board ID from the request parameters
    const { boardId } = req.params

    // Find the board in the database by ID
    const board = await Board.findOne({ id: boardId }).select('-_id -__v').exec()

    // If the board does not exist, return an error response
    if (!board) return res.status(404).json({ message: 'Board does not exist' })

    // Send the board data in the response
    res.status(200).json({
      success: true,
      message: 'Board retrieved successfully',
      data: board,
    })
  } catch (error) {
    // Handle any unexpected errors and return a user-friendly message
    res.status(500).json({
      success: false,
      message: 'An error occurred during board retrieval. Please try again.',
    })
  }
}

// Function to update a board by ID
export const updateBoard = async (req, res) => {
  try {
    // Get the board ID from the request parameters
    const { boardId } = req.params

    // Find the board in the database by ID
    const board = await Board.findOne({ id: boardId }).exec()

    // If the board does not exist, return an error response
    if (!board) return res.status(404).json({ message: 'Board does not exist' })

    // Extract the new name and description from the request body
    const { name, description } = req.body

    // Update the board's name and description if they are provided in the request body
    if (name) board.name = name
    if (description) board.description = description

    // Save the updated board to the database
    await board.save()

    // Send the updated board data in the response
    res.status(200).json({
      success: true,
      message: 'Board updated successfully',
      data: {
        id: board.id,
        name: board.name,
        description: board.description,
        userId: board.userId,
      },
    })
  } catch (error) {
    // Handle any unexpected errors and return a user-friendly message
    res.status(500).json({
      success: false,
      message: 'An error occurred during board retrieval. Please try again.',
    })
  }
}

// Function to delete a board by ID
export const deleteBoard = async (req, res) => {
  try {
    // Get the board ID from the request parameters
    const { boardId } = req.params

    // Find the board in the database by ID
    const board = await Board.findOne({ id: boardId }).exec()

    // If the board does not exist, return an error response
    if (!board) return res.status(404).json({ message: 'Board does not exist' })

    // Save the updated board to the database
    await board.deleteOne()

    // Find all lists in the database that belong to the board and delete them
    const boardLists = await List.find({ boardId: boardId }).exec()
    for (const list of boardLists) {
      await list.deleteOne()
      // Find all cards in the database that belong to the list and delete them
      const listCards = await Card.find({ listId: list.id }).exec()
      for (const card of listCards) {
        await card.deleteOne()
      }
    }

    // Send the updated board data in the response
    res.status(200).json({
      success: true,
      message: 'Board deleted successfully',
    })
  } catch (error) {
    // Handle any unexpected errors and return a user-friendly message
    res.status(500).json({
      success: false,
      message: 'An error occurred during board retrieval. Please try again.',
    })
  }
}

// Function to get all boards for a specific user
export const getUserBoards = async (req, res) => {
  try {
    // Get the user ID from the request parameters
    const { userId } = req.params

    // Find the user in the database by ID
    const user = await User.find({ id: userId }).select('-_id -password -__v').exec()

    // If the user does not exist, return an error response
    if (!user) return res.status(404).json({ message: 'User does not exist' })

    // Find all boards in the database that belong to the user
    const boards = await Board.find({ userId: userId }).select('-_id -__v').exec()

    // Send the boards data in the response
    res.status(200).json({
      success: true,
      message: 'User boards retrieved successfully',
      data: boards,
    })
  } catch (error) {
    // Handle any unexpected errors and return a user-friendly message
    res.status(500).json({
      success: false,
      message: 'An error occurred during boards retrieval. Please try again.',
    })
  }
}
