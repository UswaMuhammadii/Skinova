import { chatScripts, fallbackReply } from '../data/chatScripts.ts'
import type { ChatMessage } from '../types/domain.ts'
import type { ChatService } from './contracts.ts'
import { readJson, removeKey, ServiceError, writeJson } from './storage.ts'

const KEY = 'skinova.chat.v1'

/**
 * Prototype replies only.
 * To connect n8n later, replace `reply` with a fetch to your webhook
 * and map its text back to `{ content, source: 'prototype' }` or a new source union.
 */
function isHistory(value: unknown): value is ChatMessage[] {
  return Array.isArray(value) && value.every((item) => {
    if (!item || typeof item !== 'object') return false
    const message = item as ChatMessage
    return typeof message.id === 'string' && typeof message.content === 'string' && (message.role === 'user' || message.role === 'assistant')
  })
}

export const mockChatService: ChatService = {
  async reply({ message, history }) {
    const normalized = message.trim().toLowerCase()
    if (normalized === 'simulate error') {
      throw new ServiceError('The sample assistant could not complete that reply.')
    }
    const delay = 850 + Math.min(history.length * 40, 280)
    await new Promise((resolve) => setTimeout(resolve, delay))
    const match = chatScripts.find((script) => script.test(normalized))
    return { content: match?.content ?? fallbackReply, source: 'prototype' }
  },
  async loadHistory() {
    return readJson(KEY, isHistory) ?? []
  },
  async saveHistory(messages) {
    writeJson(KEY, messages)
  },
  async clearHistory() {
    removeKey(KEY)
  },
}
