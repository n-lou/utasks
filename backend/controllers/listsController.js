import List from '../models/List.js'
import User from '../models/User.js'
import crypto from 'crypto'

// Function to create a list for a user
export const createList = async (req, res) => {
  try {
    // Validate that the request body contains both name and userId
    if (!req.body || !req.body.name || !req.body.userId)
      return res.status(400).json({
        success: false,
        message: 'Name and userId are required',
      })

    // Extract the name, description and userId from the request body
    const { name, description = '', userId } = req.body

    // Find the user in the database by username
    const user = await User.findOne({ id: userId }).select('-_id -password -__v').exec()

    // If the user does not exist, return an error response
    if (!user) return res.status(404).json({ message: 'User does not exist' })

    // Create a new list instance with the provided name, description and userId
    const newList = new List({
      id: crypto.randomUUID(),
      name: name,
      description: description,
      userId: userId,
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
        description: newList.description,
        userId: newList.userId,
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

    // Extract the new name and description from the request body
    const { name, description } = req.body

    // Update the list's name and description if they are provided in the request body
    if (name) list.name = name
    if (description) list.description = description

    // Save the updated list to the database
    await list.save()

    // Send the updated list data in the response
    res.status(200).json({
      success: true,
      message: 'List updated successfully',
      data: {
        id: list.id,
        name: list.name,
        description: list.description,
        userId: list.userId,
      },
    })
  } catch (error) {
    console.log(error)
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

    // Send the updated list data in the response
    res.status(200).json({
      success: true,
      message: 'List deleted successfully',
    })
  } catch (error) {
    console.log(error)
    // Handle any unexpected errors and return a user-friendly message
    res.status(500).json({
      success: false,
      message: 'An error occurred during list retrieval. Please try again.',
    })
  }
}

// Function to get all lists for a specific user
export const getUserLists = async (req, res) => {
  try {
    // Get the user ID from the request parameters
    const { userId } = req.params

    // Find the user in the database by ID
    const user = await User.find({ id: userId }).select('-_id -password -__v').exec()

    // If the user does not exist, return an error response
    if (!user) return res.status(404).json({ message: 'User does not exist' })

    // Find all lists in the database that belong to the user
    const lists = await List.find({ userId: userId }).select('-_id -__v').exec()

    // Send the lists data in the response
    res.status(200).json({
      success: true,
      message: 'User lists retrieved successfully',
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
