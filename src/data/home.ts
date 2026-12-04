export const features = [
  {
    title: 'AI Skin Assistant',
    description: 'Ask skincare questions and receive calm, educational guidance you can read at your own pace.',
    to: '/assistant',
    icon: 'assistant',
    index: '01',
  },
  {
    title: 'Smart Routine Builder',
    description: 'Build morning and evening routines with steps you can add, reorder, and remove.',
    to: '/routine',
    icon: 'routine',
    index: '02',
  },
  {
    title: 'Ingredient Intelligence',
    description: 'Explore ingredients, the reasons people use them, and the cautions worth knowing.',
    to: '/ingredients',
    icon: 'ingredients',
    index: '03',
  },
  {
    title: 'Ingredient Compatibility',
    description: 'Compare two ingredients and read illustrative notes on pairing, caution, and separation.',
    to: '/compatibility',
    icon: 'compatibility',
    index: '04',
  },
  {
    title: 'Skin Concern Explorer',
    description: 'Learn about dryness, acne, pigmentation, sensitivity, and other common concerns.',
    to: '/concerns',
    icon: 'concerns',
    index: '05',
  },
  {
    title: 'Product Discovery',
    description: 'Browse a sample catalog shaped around texture, preferences, and skin notes.',
    to: '/products',
    icon: 'products',
    index: '06',
  },
] as const

export const steps = [
  {
    index: '01',
    title: 'Tell Skinova about your skin.',
    text: 'Share how your skin tends to feel, what you would like to understand, and the products already on your shelf. In this prototype, that profile stays in your browser.',
  },
  {
    index: '02',
    title: 'Explore personalized skincare guidance.',
    text: 'Move through ingredients, concerns, and compatibility notes written as education. The guidance follows your selections. It does not diagnose a condition.',
  },
  {
    index: '03',
    title: 'Build a skincare routine.',
    text: 'Arrange a morning and an evening, from cleanser to sunscreen, then keep a sample summary you can revise whenever you like.',
  },
] as const

export const suggestedQuestions = [
  'What is my skin type?',
  'Build a skincare routine for dry skin.',
  'What does niacinamide do?',
  'Can I combine retinol and salicylic acid?',
  'How can I improve uneven skin tone?',
] as const
