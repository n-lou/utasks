import api from './api'

export async function createList(list) {
  const body = { name: list.name, boardId: list.boardId, position: list.position }
  try {
    const response = await api.post('/lists', body)
    return response.data
  } catch {
    return {
      success: false,
    }
  }
}

export async function getList(listId) {
  try {
    const response = await api.get(`/lists/${listId}`)
    return response.data
  } catch {
    return {
      success: false,
    }
  }
}

export async function updateList(listId, list) {
  const body = { name: list.name, boardId: list.boardId, position: list.position }
  try {
    const response = await api.put(`/lists/${listId}`, body)
    return response.data
  } catch {
    return {
      success: false,
    }
  }
}

export async function deleteList(listId) {
  try {
    const response = await api.delete(`/lists/${listId}`)
    return response.data
  } catch {
    return {
      success: false,
    }
  }
}

export async function getBoardLists(boardId) {
  try {
    const response = await api.get(`/lists/board/${boardId}`)
    return response.data
  } catch {
    return {
      success: false,
    }
  }
}
