import type { CompatibilityNote } from '../types/domain.ts'

export const compatibilityNotes: CompatibilityNote[] = [
  {
    a: 'hyaluronic-acid',
    b: 'niacinamide',
    tone: 'paired',
    title: 'Often paired',
    body: 'Educational routines frequently layer a humectant serum with niacinamide. One supports water, the other is discussed for tone and barrier comfort. Follow with moisturizer if skin feels tight.',
  },
  {
    a: 'ceramides',
    b: 'hyaluronic-acid',
    tone: 'paired',
    title: 'Often paired',
    body: 'A common sample pattern is hyaluronic acid on damp skin, then a ceramide moisturizer to slow water loss. This is a comfort pairing, not a medical barrier repair.',
  },
  {
    a: 'ceramides',
    b: 'niacinamide',
    tone: 'paired',
    title: 'Often paired',
    body: 'Niacinamide serums are often followed by ceramide creams in both morning and evening sample routines.',
  },
  {
    a: 'azelaic-acid',
    b: 'niacinamide',
    tone: 'paired',
    title: 'Often paired',
    body: 'These two are frequently discussed together for the look of uneven tone and blemish-prone skin. If tingling shows up, sample routines drop back to one active at a time.',
  },
  {
    a: 'niacinamide',
    b: 'vitamin-c',
    tone: 'paired',
    title: 'Generally compatible in modern routines',
    body: 'Older skincare myths suggested these should never meet. Current educational guidance usually treats them as compatible, either layered or used at different times of day. Stinging still means the formula or the combination is too much for that person.',
  },
  {
    a: 'hyaluronic-acid',
    b: 'vitamin-c',
    tone: 'paired',
    title: 'Often paired',
    body: 'A watery humectant is a common companion under a vitamin C serum, or just after it, before moisturizer and sunscreen.',
  },
  {
    a: 'vitamin-c',
    b: 'zinc-oxide',
    tone: 'paired',
    title: 'A familiar morning sequence',
    body: 'Sample morning routines place vitamin C underneath moisturizer and a mineral sunscreen. The sunscreen is the protection step. The serum is not.',
  },
  {
    a: 'niacinamide',
    b: 'zinc-oxide',
    tone: 'paired',
    title: 'Often paired',
    body: 'Niacinamide in the morning, finished with sunscreen, is one of the most repeated educational sequences in this prototype.',
  },
  {
    a: 'ceramides',
    b: 'salicylic-acid',
    tone: 'paired',
    title: 'Often paired',
    body: 'When a BHA is used, a ceramide moisturizer afterward is a typical way sample routines offset dryness.',
  },
  {
    a: 'retinol',
    b: 'squalane',
    tone: 'paired',
    title: 'Often paired as a buffer',
    body: 'A few drops of squalane before or after retinol is a common educational trick for reducing tightness. It does not remove the need to start slowly.',
  },
  {
    a: 'ceramides',
    b: 'retinol',
    tone: 'paired',
    title: 'Often paired',
    body: 'Moisturizer around a retinoid night is standard beginner education. Some people apply moisturizer first, then retinol. Others reverse that. Comfort is the signal this prototype highlights.',
  },
  {
    a: 'centella',
    b: 'ceramides',
    tone: 'paired',
    title: 'Often paired',
    body: 'Soothing botanicals and barrier lipids show up together in comfort-focused creams. Still introduce the product as a whole, because extracts can irritate some people.',
  },
  {
    a: 'hyaluronic-acid',
    b: 'peptides',
    tone: 'paired',
    title: 'Often paired',
    body: 'Peptide serums and humectants are frequently layered in gentle routines that are not built around acids.',
  },
  {
    a: 'retinol',
    b: 'salicylic-acid',
    tone: 'separate',
    title: 'Often separated',
    body: 'Both can leave skin dry or irritated. Educational routines usually place them on different nights, or use one for a while before adding the other. A moisturizer and morning sunscreen stay in the picture. Some finished products combine related ingredients at modest levels. That is not a reason to mix every retinoid with every acid.',
  },
  {
    a: 'glycolic-acid',
    b: 'retinol',
    tone: 'separate',
    title: 'Often separated',
    body: 'AHAs and retinoids are a classic “different nights” pairing in beginner education. Using both on the same evening is a common path to flaking and sting.',
  },
  {
    a: 'retinol',
    b: 'vitamin-c',
    tone: 'separate',
    title: 'Often split by time of day',
    body: 'A familiar sample schedule puts vitamin C in the morning and retinol in the evening. Some stable formulas are designed to coexist. If you are building a routine from separate products, separating them is the simpler educational path.',
  },
  {
    a: 'benzoyl-peroxide',
    b: 'retinol',
    tone: 'separate',
    title: 'Often separated',
    body: 'These two are both active and can be very drying together. Sample routines assign them to different evenings. Benzoyl peroxide can also bleach fabric.',
  },
  {
    a: 'glycolic-acid',
    b: 'salicylic-acid',
    tone: 'care',
    title: 'Use with care',
    body: 'Layering an AHA and a BHA multiplies exfoliation. Educational routines for beginners pick one exfoliant, or alternate nights, and watch for sting and shine-from-irritation.',
  },
  {
    a: 'benzoyl-peroxide',
    b: 'salicylic-acid',
    tone: 'care',
    title: 'Use with care',
    body: 'Both are discussed for blemish-prone skin, and both can be drying. Many sample routines choose one as the treatment step rather than wearing both leave-on products together.',
  },
  {
    a: 'azelaic-acid',
    b: 'salicylic-acid',
    tone: 'care',
    title: 'Use with care',
    body: 'People do use these in the same broader routine, often at different times. Layering both leave-on acids at the start is a frequent source of tingling. Introduce one first.',
  },
  {
    a: 'salicylic-acid',
    b: 'vitamin-c',
    tone: 'care',
    title: 'Use with care',
    body: 'A morning vitamin C and an evening BHA is easier to tolerate, in most educational examples, than applying both at once. Stinging is a sign to separate them further.',
  },
  {
    a: 'glycolic-acid',
    b: 'vitamin-c',
    tone: 'care',
    title: 'Use with care',
    body: 'Both can feel potent. Sample routines that include each one tend to keep the acid in the evening and vitamin C in the morning, with sunscreen during the day.',
  },
]

export function findCompatibility(left: string, right: string) {
  if (!left || !right || left === right) return null
  const [a, b] = [left, right].sort()
  return compatibilityNotes.find((note) => note.a === a && note.b === b) ?? null
}
