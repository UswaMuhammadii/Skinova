import type { SkinConcern } from '../types/domain.ts'

export const concerns: SkinConcern[] = [
  {
    slug: 'acne',
    name: 'Acne and blemishes',
    summary: 'A plain-language look at blemish-prone skin, without turning a website into a diagnosis.',
    overview:
      'Acne is a medical condition with many patterns, from occasional blemishes to painful, deep lesions. Skinova does not diagnose acne or suggest a treatment plan. This page collects the educational topics people usually meet first: gentle cleansing, not stacking every active at once, and knowing when a clinician should take over.',
    everydayNotes: [
      'A simple cleanser, a treatment step you tolerate, a moisturizer, and sunscreen is a common educational starting shape.',
      'Salicylic acid and benzoyl peroxide are ingredients people often read about. They can also be drying.',
      'Picking and harsh scrubs are widely discouraged in skincare education because they can leave marks and more irritation.',
    ],
    ingredientSlugs: ['salicylic-acid', 'benzoyl-peroxide', 'niacinamide', 'azelaic-acid'],
    whenToSeekCare:
      'Painful, widespread, scarring, or sudden acne should be discussed with a dermatologist or other licensed clinician. So should acne that arrives with other symptoms that worry you.',
  },
  {
    slug: 'dry-skin',
    name: 'Dry skin',
    summary: 'Tightness, flaking, and routines that focus on comfort and a supported barrier.',
    overview:
      'Dry skin often feels tight after cleansing and may look flaky or dull. Weather, hot water, strong cleansers, and active ingredients can all make that feeling stronger. This is a description of a common pattern, not a measurement of your skin.',
    everydayNotes: [
      'Cream cleansers and lukewarm water are frequent suggestions in dry-skin education.',
      'Humectants such as hyaluronic acid are usually followed by a ceramide or lipid moisturizer.',
      'Strong acids and frequent retinoids are often paused while skin feels compromised.',
    ],
    ingredientSlugs: ['hyaluronic-acid', 'ceramides', 'squalane', 'centella'],
    whenToSeekCare:
      'Cracking, bleeding, intense itch, or a rash that spreads is a reason to seek clinical care rather than add more products.',
  },
  {
    slug: 'oily-skin',
    name: 'Oily skin',
    summary: 'Shine and congestion, and why stripping the skin is rarely the whole answer.',
    overview:
      'Oily skin often looks shiny by midday, especially through the center of the face. Educational routines usually stay lightweight without skipping moisturizer entirely. Over-cleansing can leave skin feeling tight and then shiny again.',
    everydayNotes: [
      'Gel cleansers are a common match for this pattern.',
      'Niacinamide is frequently explored for oil balance and the look of pores.',
      'A gel-cream can moisturize without a heavy finish, and sunscreen still closes the morning.',
    ],
    ingredientSlugs: ['niacinamide', 'salicylic-acid', 'hyaluronic-acid', 'zinc-oxide'],
    whenToSeekCare:
      'Sudden oiliness with hair loss, cycle changes, or other systemic symptoms is a medical conversation, not a cleanser problem.',
  },
  {
    slug: 'combination-skin',
    name: 'Combination skin',
    summary: 'When the T-zone and the cheeks seem to want different things.',
    overview:
      'Combination skin usually means a shinier forehead, nose, or chin with cheeks that feel comfortable or slightly dry. Many people do well with one simple routine and a slightly richer cream only where the skin feels tight.',
    everydayNotes: [
      'A gentle gel or milk cleanser can sit between foaming and cream textures.',
      'Lightweight hydrating serums are often used all over, with richer cream on dry patches.',
      'Exfoliants, if used, are often kept to the areas that clog rather than the whole face.',
    ],
    ingredientSlugs: ['niacinamide', 'hyaluronic-acid', 'ceramides', 'salicylic-acid'],
    whenToSeekCare:
      'If one area is painful, persistently red, or flaking in a way that feels like a rash, have a clinician look rather than treating the whole face as “combination.”',
  },
  {
    slug: 'hyperpigmentation',
    name: 'Hyperpigmentation',
    summary: 'Darker-looking patches, and the long game of sun protection plus patience.',
    overview:
      'Hyperpigmentation is a broad term for skin that looks darker in patches or spots. Sun exposure, healed blemishes, and inflammation are commonly discussed contributors. Skinova cannot tell you which kind you have. Cosmetic routines people read about emphasize daily sunscreen and a small number of brightening ingredients.',
    everydayNotes: [
      'Sunscreen is the step educational guides return to most often.',
      'Vitamin C, niacinamide, and azelaic acid are frequent reading topics.',
      'Visible change, when it happens with cosmetic care, is usually discussed in weeks to months, not days.',
    ],
    ingredientSlugs: ['vitamin-c', 'niacinamide', 'azelaic-acid', 'zinc-oxide'],
    whenToSeekCare:
      'Spots that change shape, bleed, itch, or appear suddenly should be examined by a clinician. Do not wait for a serum to explain a changing lesion.',
  },
  {
    slug: 'uneven-skin-tone',
    name: 'Uneven skin tone',
    summary: 'A softer way to talk about dullness, blotchiness, and tone that looks inconsistent.',
    overview:
      'Uneven tone is everyday language, not a diagnosis. It can describe dullness, redness in some areas, or darker marks left after blemishes. The educational routine is still simple: gentle cleansing, a treatment you tolerate, moisturizer, and consistent sun protection.',
    everydayNotes: [
      'A morning antioxidant such as vitamin C is a common sample step.',
      'Niacinamide is often explored alongside it, in the same routine or at another time of day.',
      'Scrubs that promise instant evenness often leave skin more irritated.',
    ],
    ingredientSlugs: ['vitamin-c', 'niacinamide', 'azelaic-acid', 'zinc-oxide'],
    whenToSeekCare:
      'Tone changes with itching, scaling, or tenderness can be a skin condition. A clinician can tell the difference. This page cannot.',
  },
  {
    slug: 'sensitive-skin',
    name: 'Sensitive skin',
    summary: 'Reactive, sting-prone skin and the case for fewer, quieter products.',
    overview:
      'Sensitive skin is a description people use when products sting, flush, or feel uncomfortable. It can overlap with dry skin or with conditions that need a clinician. The educational pattern is a short routine, fragrance-free formulas when possible, and one change at a time.',
    everydayNotes: [
      'New actives are often introduced weeks apart, not all in one evening.',
      'Centella, ceramides, and simple humectants are frequent comfort-focused ingredients.',
      'Essential oils and strong acids are common things reactive routines leave out at the start.',
    ],
    ingredientSlugs: ['centella', 'ceramides', 'hyaluronic-acid', 'zinc-oxide'],
    whenToSeekCare:
      'Swelling, oozing, eye involvement, or reactions that keep returning should be assessed clinically. Stop experimenting with actives while skin is acutely irritated.',
  },
  {
    slug: 'clogged-pores',
    name: 'Clogged pores',
    summary: 'Blackheads, congestion, and a calmer approach than squeezing.',
    overview:
      'Clogged pores and blackheads are common cosmetic concerns. Educational material often points to salicylic acid because it is oil-soluble, and to consistent but gentle cleansing. Extraction, especially at home, can bruise skin and leave marks.',
    everydayNotes: [
      'A BHA a few nights a week is a typical sample pattern for congestion.',
      'Heavy oils and thick occlusive layers can feel like too much for some people in this group.',
      'Sunscreen and moisturizer still belong in the routine. Skipping them does not “dry out” a clog in a useful way.',
    ],
    ingredientSlugs: ['salicylic-acid', 'niacinamide', 'ceramides', 'zinc-oxide'],
    whenToSeekCare:
      'Deep, painful bumps are not ordinary blackheads. Have a clinician assess them instead of using stronger and stronger acids.',
  },
]

export function getConcern(slug: string) {
  return concerns.find((item) => item.slug === slug)
}
