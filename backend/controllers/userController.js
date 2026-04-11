import User from '../models/User.js'

export const getAllUsers = async (req, res) => {
  const users = await User.find({}).select('-_id -password -__v').exec()

  res.status(200).json({
    success: true,
    message: 'Users found',
    data: users,
  })
}

export const getUserById = async (req, res) => {
  const { id } = req.params
  const user = await User.findOne({ id }).select('-_id -password -__v').exec()

  if (!user) return res.status(404).json({ success: false, message: 'User does not exist' })

  res.status(200).json({
    success: true,
    message: 'User found',
    data: user,
  })
}
