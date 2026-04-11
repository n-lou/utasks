import { tokens } from '../data/sessionStore.js'

export function authorize(req, res, next) {
  // Check for token in cookies or Authorization header
  let token = req.cookies.authToken

  // If not found in cookies, check Authorization header
  if (!token && req.headers.authorization) {
    token = req.headers.authorization.replace('Bearer ', '')
  }

  // If token is still not found, return an error response
  if (!token) {
    return res.status(401).json({ error: 'Token is missing' })
  }

  // Validate the token by checking if it exists in the session store
  const userId = tokens.get(token)

  // If the token is invalid (not found in the session store), return an error response
  if (!userId) {
    return res.status(401).json({ error: 'Invalid token' })
  }

  // If the token is valid, attach the user ID to the request object and call the next middleware
  req.userId = userId

  // Call the next middleware or route handler
  next()
}
