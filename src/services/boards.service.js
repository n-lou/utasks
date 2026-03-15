import api from './api'

export async function createBoard(board) {
  const body = { name: board.name, description: board.description, userId: board.userId }
  try {
    const response = await api.post('/boards', body)
    return response.data
  } catch {
    return {
      success: false,
    }
  }
}

export async function getBoard(boardId) {
  try {
    const response = await api.get(`/boards/${boardId}`)
    return response.data
  } catch {
    return {
      success: false,
    }
  }
}

export async function updateBoard(boardId, board) {
  const body = { name: board.name, description: board.description }
  try {
    const response = await api.put(`/boards/${boardId}`, body)
    return response.data
  } catch {
    return {
      success: false,
    }
  }
}

export async function deleteBoard(boardId) {
  try {
    const response = await api.delete(`/boards/${boardId}`)
    return response.data
  } catch {
    return {
      success: false,
    }
  }
}

export async function getUserBoards(userId) {
  try {
    const response = await api.get(`/boards/user/${userId}`)
    return response.data
  } catch {
    return {
      success: false,
    }
  }
}
