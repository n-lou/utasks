import api from './api'

export async function createCard(card) {
  const body = {
    title: card.title,
    description: card.description,
    listId: card.listId,
    dueDate: card.dueDate,
    priority: card.priority,
    position: card.position,
  }
  try {
    const response = await api.post('/cards', body)
    return response.data
  } catch (error) {
    console.error('Error creating card:', error.response.data)
    return {
      success: false,
    }
  }
}

export async function getCard(cardId) {
  try {
    const response = await api.get(`/cards/${cardId}`)
    return response.data
  } catch {
    return {
      success: false,
    }
  }
}

export async function updateCard(cardId, card) {
  const body = {
    title: card.title,
    description: card.description,
    listId: card.listId,
    dueDate: card.dueDate,
    priority: card.priority,
    isCompleted: card.isCompleted,
    position: card.position,
  }
  try {
    const response = await api.put(`/cards/${cardId}`, body)
    return response.data
  } catch {
    return {
      success: false,
    }
  }
}

export async function deleteCard(cardId) {
  try {
    const response = await api.delete(`/cards/${cardId}`)
    return response.data
  } catch {
    return {
      success: false,
    }
  }
}

export async function getListCards(listId) {
  try {
    const response = await api.get(`/cards/list/${listId}`)
    return response.data
  } catch {
    return {
      success: false,
    }
  }
}
