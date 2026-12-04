import { RotateCcw, SendHorizontal } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { suggestedQuestions } from '../../data/home.ts'
import { chatService, ServiceError } from '../../services/index.ts'
import type { ChatMessage } from '../../types/domain.ts'

const welcome: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  source: 'welcome',
  createdAt: '',
  content:
    'Hello. I am the Skinova prototype assistant. I can share educational sample notes about skin types, ingredients, and simple routines. I am not a dermatologist, and no live AI model is connected in this version.',
}

export function AssistantChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([welcome])
  const [draft, setDraft] = useState('')
  const [typing, setTyping] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [ready, setReady] = useState(false)
  const scroller = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    let active = true
    chatService
      .loadHistory()
      .then((history) => {
        if (!active) return
        if (history.length > 0) setMessages(history)
        setReady(true)
      })
      .catch((reason: unknown) => {
        if (!active) return
        setError(reason instanceof ServiceError ? reason.message : 'Saved messages could not be opened.')
        setReady(true)
      })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!ready) return
    const stored = messages.filter((message) => message.id !== 'welcome')
    if (stored.length === 0) return
    chatService.saveHistory(messages).catch((reason: unknown) => {
      setError(reason instanceof ServiceError ? reason.message : 'This conversation could not be saved in the browser.')
    })
  }, [messages, ready])

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing])

  async function send(text: string) {
    const content = text.trim()
    if (!content || typing) return
    setError(null)
    setDraft('')
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      source: 'visitor',
      content,
      createdAt: new Date().toISOString(),
    }
    const history = [...messages, userMessage]
    setMessages(history)
    setTyping(true)
    try {
      const reply = await chatService.reply({ message: content, history })
      setMessages((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          role: 'assistant',
          source: reply.source,
          content: reply.content,
          createdAt: new Date().toISOString(),
        },
      ])
    } catch (reason: unknown) {
      setError(reason instanceof ServiceError ? reason.message : 'The sample assistant could not reply.')
    } finally {
      setTyping(false)
      inputRef.current?.focus()
    }
  }

  async function clearConversation() {
    await chatService.clearHistory()
    setMessages([welcome])
    setError(null)
  }

  return (
    <div className="grid gap-4 lg:h-[min(760px,calc(100svh-8.5rem))] lg:grid-cols-[270px_1fr]">
      <aside className="rounded-[28px] border border-sage-deep/10 bg-white/60 p-5">
        <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-sage uppercase">Try asking</p>
        <div className="mt-4 flex flex-col gap-2">
          {suggestedQuestions.map((question) => (
            <button
              key={question}
              type="button"
              className="rounded-2xl border border-sage-deep/10 bg-ivory/80 px-3 py-3 text-left text-sm leading-snug text-ink-soft transition hover:border-sage/40 hover:bg-white"
              onClick={() => void send(question)}
            >
              {question}
            </button>
          ))}
        </div>
        <p className="mt-5 text-xs leading-relaxed text-muted">
          Replies are written samples stored in the app. The chat service is the piece to replace with an n8n webhook later.
        </p>
      </aside>

      <section className="flex min-h-[560px] flex-col overflow-hidden rounded-[28px] border border-sage-deep/10 bg-paper/80 shadow-[0_24px_50px_-36px_rgb(49_66_56/0.8)]">
        <header className="flex items-center justify-between gap-3 border-b border-sage-deep/10 px-4 py-4 sm:px-5">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-sage-deep font-serif text-ivory">S</span>
            <div>
              <p className="font-semibold text-ink">Skinova Assistant</p>
              <p className="text-xs text-muted">Sample educational replies</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => void clearConversation()}
            className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm text-ink-soft hover:bg-sage-50"
          >
            <RotateCcw size={15} />
            Clear conversation
          </button>
        </header>

        <div ref={scroller} className="flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-5" role="log" aria-live="polite" aria-relevant="additions">
          {messages.map((message) => (
            <article key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[90%] rounded-[24px] px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap sm:max-w-[75%] ${
                  message.role === 'user'
                    ? 'bg-sage-deep text-ivory'
                    : 'border border-white bg-white/80 text-ink-soft shadow-[0_10px_30px_-24px_rgb(49_66_56/0.8)]'
                }`}
              >
                {message.role === 'assistant' ? (
                  <p className="mb-1 text-[0.65rem] font-semibold tracking-[0.16em] text-sage uppercase">
                    {message.source === 'welcome' ? 'Welcome' : 'Prototype'}
                  </p>
                ) : null}
                {message.content}
              </div>
            </article>
          ))}
          {typing ? (
            <div className="flex justify-start" aria-label="Assistant is writing a sample reply">
              <div className="flex gap-1 rounded-full border border-white bg-white/80 px-4 py-3">
                {[0, 1, 2].map((dot) => (
                  <span key={dot} className="typing-dot h-1.5 w-1.5 rounded-full bg-sage" style={{ animationDelay: `${dot * 0.15}s` }} />
                ))}
              </div>
            </div>
          ) : null}
        </div>

        {error ? <p className="px-5 text-sm text-sand-deep">{error}</p> : null}

        <form
          className="border-t border-sage-deep/10 p-3 sm:p-4"
          onSubmit={(event) => {
            event.preventDefault()
            void send(draft)
          }}
        >
          <div className="flex items-end gap-2 rounded-[24px] border border-sage-deep/10 bg-white/80 p-2">
            <label className="sr-only" htmlFor="assistant-message">
              Message Skinova
            </label>
            <textarea
              id="assistant-message"
              ref={inputRef}
              rows={1}
              value={draft}
              placeholder="Ask about a routine, an ingredient, or a skin concern"
              className="max-h-32 min-h-11 flex-1 resize-none bg-transparent px-3 py-2 text-sm text-ink outline-none placeholder:text-muted"
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey) {
                  event.preventDefault()
                  void send(draft)
                }
              }}
            />
            <button
              type="submit"
              disabled={!draft.trim() || typing}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sage-deep text-ivory disabled:opacity-40"
              aria-label="Send message"
            >
              <SendHorizontal size={16} />
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
