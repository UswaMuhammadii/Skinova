import type {
  CatalogProduct,
  ChatMessage,
  Ingredient,
  IngredientCategory,
  RoutineDraft,
  SkinConcern,
  SkinProfile,
} from '../types/domain.ts'

/**
 * Integration boundary for the assistant.
 * Swap `mockChatService` for an n8n webhook client without changing the chat UI.
 * Do not place API keys or webhook secrets in frontend code.
 */
export interface ChatService {
  reply(input: { message: string; history: ChatMessage[] }): Promise<{ content: string; source: 'prototype' }>
  loadHistory(): Promise<ChatMessage[]>
  saveHistory(messages: ChatMessage[]): Promise<void>
  clearHistory(): Promise<void>
}

/** Browser-local profile today. A user-profile API can replace this later. */
export interface ProfileService {
  load(): Promise<SkinProfile | null>
  save(profile: SkinProfile): Promise<SkinProfile>
  clear(): Promise<void>
}

/** Catalog reads. A future knowledge or RAG source can replace the mock list. */
export interface IngredientService {
  list(): Promise<Ingredient[]>
  get(slug: string): Promise<Ingredient | null>
  spotlight(): Promise<Ingredient[]>
}

export interface ConcernService {
  list(): Promise<SkinConcern[]>
  get(slug: string): Promise<SkinConcern | null>
}

/** Sample catalog. A product API can replace this without changing the grid. */
export interface ProductService {
  list(): Promise<CatalogProduct[]>
  get(id: string): Promise<CatalogProduct | null>
}

export interface RoutineService {
  load(): Promise<RoutineDraft | null>
  save(draft: RoutineDraft): Promise<void>
  clear(): Promise<void>
  buildSample(profile: SkinProfile | null): RoutineDraft
}

export type IngredientFilter = {
  query: string
  category: IngredientCategory | 'all'
}
