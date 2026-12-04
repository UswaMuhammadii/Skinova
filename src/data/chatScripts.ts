export interface ChatScript {
  test: (query: string) => boolean
  content: string
}

const close =
  '\n\nThis is sample educational text from the Skinova prototype. No live AI model is connected, and nothing here is medical advice.'

export const chatScripts: ChatScript[] = [
  {
    test: (query) => /retinol/.test(query) && /salicylic|bha/.test(query),
    content:
      'Retinol and salicylic acid are both active. Used together, especially at the beginning, they often leave skin dry, flaky, or stingy.' +
      '\n\nMany educational routines separate them: salicylic acid on some evenings, retinol on others. A plain moisturizer can sit around either step. Sunscreen in the morning is part of that education, because both can leave skin more sensitive to the sun.' +
      '\n\nA finished product that combines modest amounts is different from mixing two strong leave-on products yourself. If you are pregnant, using a prescription retinoid, or your skin is very reactive, ask a clinician before experimenting.' +
      close,
  },
  {
    test: (query) => /skin type|what is my skin|my skin type/.test(query),
    content:
      'Skin type is a description of how skin tends to feel, not a diagnosis I can make from a message.' +
      '\n\nDry skin often feels tight or looks flaky. Oily skin may look shiny, especially through the center of the face. Combination skin does some of both. “Normal” usually means comfortable for most of the day. Sensitive is the word people use when products sting, flush, or feel uncomfortable.' +
      '\n\nUse the skin profile to record what you notice, then read the matching guides. If your skin is painful, rapidly changing, or worrying you, a licensed clinician is the right conversation.' +
      close,
  },
  {
    test: (query) => /dry/.test(query) && /routine|regimen|build/.test(query),
    content:
      'A simple educational routine for dry skin focuses on gentle cleansing, water, and a cream that feels cushioning.' +
      '\n\nMorning sample: a cream cleanser, hyaluronic acid on damp skin, a ceramide moisturizer, then sunscreen. Evening sample: the same cleanser, moisturizer again, and a few drops of a lightweight lipid such as squalane if the skin still feels tight.' +
      '\n\nStrong acids and frequent retinoids are usually introduced later, or left out, while dryness is the main issue. Add one product at a time so you can tell what helped.' +
      close,
  },
  {
    test: (query) => /oily/.test(query) && /routine|regimen|build/.test(query),
    content:
      'Educational routines for oily skin stay light without skipping moisture.' +
      '\n\nMorning sample: a gel cleanser, a niacinamide serum, a gel-cream, and sunscreen. Evening sample: cleanse again, and if congestion is the issue, a salicylic acid treatment a few nights a week rather than every night. Moisturizer still follows.' +
      '\n\nFoaming until skin squeaks often makes shine worse later. This is a prototype example, not a prescription.' +
      close,
  },
  {
    test: (query) => /niacinamide|vitamin b3|b3/.test(query),
    content:
      'Niacinamide is a form of vitamin B3. Skincare education discusses it for the look of uneven tone, the appearance of pores, and the comfort of the skin barrier. It shows up in serums and moisturizers at many strengths.' +
      '\n\nPeople commonly pair it with humectants, ceramides, and sunscreen. A brief flush can happen when it is layered with strong acids. Introducing one new product at a time is the cautious approach this prototype keeps repeating.' +
      close,
  },
  {
    test: (query) => /hyaluronic/.test(query),
    content:
      'Hyaluronic acid is a humectant. It draws water, which is why serums that contain it are discussed for tightness and a dewier feel. Apply it on damp skin, then use a moisturizer so that water has something to sit under.' +
      '\n\nIt is generally treated as easy to combine. It will not, by itself, resolve acne, pigment, or a damaged barrier.' +
      close,
  },
  {
    test: (query) => /uneven|pigment|dark spot|tone|dull/.test(query),
    content:
      'Uneven tone and dullness are everyday descriptions, not a diagnosis. Sun exposure, healed blemishes, and irritation are topics people commonly read about alongside them.' +
      '\n\nSample routines emphasize a small set of steps: sunscreen every morning, and ingredients such as vitamin C, niacinamide, or azelaic acid if the skin tolerates them. Visible change, when cosmetic care is discussed at all, is usually framed in weeks, not overnight.' +
      '\n\nSpots that change, itch, bleed, or appear suddenly should be examined by a clinician. A serum is not the tool for that decision.' +
      close,
  },
  {
    test: (query) => /sensitive|sting|redness|irritat/.test(query),
    content:
      'Sensitive is a useful word when products sting or skin flushes easily. It is not a diagnosis. The educational pattern is a short routine: gentle cleanser, a comfort-focused moisturizer with ingredients such as ceramides or centella, and sunscreen.' +
      '\n\nLeave acids, retinoids, and fragrance for later, or skip them. One new product at a time. If skin is swelling, oozing, or painful, stop the experiment and speak with a clinician.' +
      close,
  },
  {
    test: (query) => /acne|blemish|breakout|pimple/.test(query),
    content:
      'Acne ranges from an occasional blemish to a medical condition that scars or hurts. This prototype cannot tell which one you are describing.' +
      '\n\nEducational first steps people read about include a gentle cleanser, one treatment ingredient such as salicylic acid or benzoyl peroxide, a moisturizer, and sunscreen. Stacking every active usually means more irritation, not faster clarity.' +
      '\n\nPainful, deep, widespread, or scarring acne belongs with a dermatologist or other licensed clinician.' +
      close,
  },
  {
    test: (query) => /sunscreen|spf|sun protection/.test(query),
    content:
      'Sunscreen is the morning step educational routines almost always keep, especially when the rest of the routine includes acids, retinoids, or vitamin C. Mineral filters such as zinc oxide are one option. An even layer matters more than the elegance of the texture.' +
      '\n\nThis prototype does not choose an SPF number for you. Outdoor time still calls for the reapplication habits on the product label.' +
      close,
  },
]

export const fallbackReply =
  'I can share sample educational notes on skin types, routines, and ingredients such as niacinamide, hyaluronic acid, salicylic acid, and vitamin C.' +
  '\n\nTry one of the suggested questions, or ask for a routine idea for dry, oily, or sensitive skin. A future version can connect this screen to a live assistant. Nothing in this chat is medical advice, and no model is connected right now.'
