import type { Ingredient, IngredientCategory } from '../types/domain.ts'

export const categoryLabels: Record<IngredientCategory, string> = {
  humectant: 'Humectant',
  exfoliant: 'Exfoliant',
  brightening: 'Brightening',
  barrier: 'Barrier',
  antioxidant: 'Antioxidant',
  soothing: 'Soothing',
  retinoid: 'Retinoid',
  treatment: 'Treatment',
  spf: 'Sun protection',
}

export const ingredients: Ingredient[] = [
  {
    slug: 'niacinamide',
    name: 'Niacinamide',
    aka: 'Vitamin B3',
    monogram: 'B3',
    category: 'brightening',
    summary: 'A versatile form of vitamin B3 often explored for tone, the look of pores, and barrier comfort.',
    description:
      'Niacinamide appears in many serums and moisturizers. In skincare education it is discussed for helping skin look more even, for the appearance of pores, and for supporting a comfortable moisture barrier. It is widely used in both simple and layered routines.',
    commonlyDiscussedFor: ['Uneven-looking tone', 'The look of pores', 'Barrier comfort', 'Oil balance'],
    cautions: [
      'Some people notice flushing or tingling when they pair it with strong acids.',
      'Introduce one new product at a time so you can tell what your skin is responding to.',
    ],
    routineNotes: [
      'Often used morning or evening, before moisturizer.',
      'Pairs in many sample routines with ceramides, hyaluronic acid, and sunscreen.',
    ],
    pairsOftenWith: ['hyaluronic-acid', 'ceramides', 'azelaic-acid', 'zinc-oxide'],
    wash: 'linear-gradient(160deg, #e7f0e8 0%, #fbf8f4 48%, #efe6f4 100%)',
    spotlightOrder: 1,
  },
  {
    slug: 'hyaluronic-acid',
    name: 'Hyaluronic Acid',
    aka: 'Sodium hyaluronate in many formulas',
    monogram: 'HA',
    category: 'humectant',
    summary: 'A water-binding humectant used to help skin feel cushioned and look dewy.',
    description:
      'Hyaluronic acid is a humectant, which means it draws water. In leave-on skincare it is discussed for helping skin feel bouncier and less tight. Different molecular weights are a formula detail, not a promise of deeper results.',
    commonlyDiscussedFor: ['Dryness', 'Tightness', 'Dewy texture', 'Layering under creams'],
    cautions: [
      'In very dry air, humectants are often followed with a moisturizer so water is not left to evaporate.',
      'A sticky feel usually comes from the formula, not from “more being better.”',
    ],
    routineNotes: [
      'Commonly applied on damp skin, then sealed with moisturizer.',
      'Generally discussed as easy to pair with other leave-on steps.',
    ],
    pairsOftenWith: ['ceramides', 'niacinamide', 'squalane', 'peptides'],
    wash: 'linear-gradient(165deg, #e5f2f4 0%, #fbf8f4 55%, #e7efe8 100%)',
    spotlightOrder: 2,
  },
  {
    slug: 'salicylic-acid',
    name: 'Salicylic Acid',
    aka: 'BHA',
    monogram: 'BHA',
    category: 'exfoliant',
    summary: 'An oil-soluble exfoliant often explored for clogged pores and blemish-prone skin.',
    description:
      'Salicylic acid is a beta hydroxy acid. Educational guides describe it as oil-soluble, which is why it is frequently discussed for blackheads and clogged-looking pores. It is an active ingredient and can be drying.',
    commonlyDiscussedFor: ['Clogged pores', 'Blackheads', 'Occasional blemishes', 'Oily T-zone'],
    cautions: [
      'Can sting, flake, or leave skin feeling tight, especially with other actives.',
      'Morning sunscreen is a standard companion in routines that use exfoliating acids.',
      'Not a treatment plan for medical acne. Painful or persistent breakouts deserve clinical care.',
    ],
    routineNotes: [
      'Often scheduled a few evenings a week rather than layered with retinoids.',
      'A plain moisturizer afterward is a common way to buffer dryness.',
    ],
    pairsOftenWith: ['niacinamide', 'ceramides', 'zinc-oxide'],
    wash: 'linear-gradient(160deg, #efe4d4 0%, #fbf8f4 50%, #e7efe8 100%)',
    spotlightOrder: 3,
  },
  {
    slug: 'ceramides',
    name: 'Ceramides',
    aka: 'Skin-identical lipids',
    monogram: 'CER',
    category: 'barrier',
    summary: 'Lipids discussed for helping the skin barrier hold moisture and feel comfortable.',
    description:
      'Ceramides are lipids that educational sources describe as part of the skin barrier. In moisturizers they are used to help skin feel less tight and to support a comfortable surface after cleansing or actives.',
    commonlyDiscussedFor: ['Dryness', 'Barrier comfort', 'Post-cleanse tightness', 'Sensitive-feeling skin'],
    cautions: [
      'Rich creams can feel heavy on very oily skin. A lighter lotion is a common alternative.',
      'Ceramides are supportive ingredients, not a repair claim for injured skin.',
    ],
    routineNotes: [
      'Typically the moisturizer step, morning and evening.',
      'Often placed after watery serums.',
    ],
    pairsOftenWith: ['hyaluronic-acid', 'niacinamide', 'squalane', 'centella'],
    wash: 'linear-gradient(160deg, #f3eadf 0%, #fbf8f4 46%, #e9e3f2 100%)',
    spotlightOrder: 4,
  },
  {
    slug: 'azelaic-acid',
    name: 'Azelaic Acid',
    aka: 'Dicarboxylic acid',
    monogram: 'AZA',
    category: 'brightening',
    summary: 'Often explored for the look of uneven tone and for blemish-prone, easily flushed skin.',
    description:
      'Azelaic acid is discussed in skincare education for the look of dark marks after blemishes and for skin that feels both congested and reactive. Cosmetic formulas and clinician-prescribed strengths are not the same thing.',
    commonlyDiscussedFor: ['Look of post-blemish marks', 'Uneven tone', 'Rough texture', 'Redness-prone routines'],
    cautions: [
      'Tingling is a commonly reported sensation while skin adjusts.',
      'Prescription azelaic acid should be used as a clinician directs. This page does not replace that guidance.',
    ],
    routineNotes: [
      'Often used once daily at first, then increased if the skin stays comfortable.',
      'Frequently paired in sample routines with niacinamide and a simple moisturizer.',
    ],
    pairsOftenWith: ['niacinamide', 'ceramides', 'zinc-oxide'],
    wash: 'linear-gradient(165deg, #f6e7ea 0%, #fbf8f4 52%, #e7efe8 100%)',
    spotlightOrder: 5,
  },
  {
    slug: 'vitamin-c',
    name: 'Vitamin C',
    aka: 'Ascorbic acid and derivatives',
    monogram: 'C',
    category: 'antioxidant',
    summary: 'An antioxidant step many morning routines use for brightness and environmental exposure.',
    description:
      'Vitamin C in skincare usually means ascorbic acid or a more stable derivative. Educational guides describe it as an antioxidant and discuss it for a brighter-looking complexion. Derivatives are often gentler. Pure ascorbic acid can be potent and unstable.',
    commonlyDiscussedFor: ['Dull-looking skin', 'Uneven tone', 'Morning antioxidant step'],
    cautions: [
      'Ascorbic acid can sting on compromised or very sensitive skin.',
      'Color change toward deep orange-brown can mean an unstable formula has oxidized.',
      'Sunscreen still matters. An antioxidant serum is not sun protection.',
    ],
    routineNotes: [
      'Commonly a morning serum, under moisturizer and sunscreen.',
      'Many sample routines keep retinoids for the evening instead of layering them together.',
    ],
    pairsOftenWith: ['niacinamide', 'hyaluronic-acid', 'zinc-oxide'],
    wash: 'linear-gradient(160deg, #f8efd8 0%, #fbf8f4 50%, #f3e8f1 100%)',
    spotlightOrder: 6,
  },
  {
    slug: 'retinol',
    name: 'Retinol',
    aka: 'A cosmetic retinoid',
    monogram: 'RET',
    category: 'retinoid',
    summary: 'A vitamin A derivative often introduced slowly for texture and the look of fine lines.',
    description:
      'Retinol is one of several retinoids. Over-the-counter retinol is frequently discussed for texture and the look of fine lines. It is an active ingredient. Dryness, flaking, and sensitivity are common while skin adjusts. Prescription retinoids are a separate medical decision.',
    commonlyDiscussedFor: ['Texture', 'The look of fine lines', 'Evening treatment step'],
    cautions: [
      'Start with fewer nights per week. More is a common reason routines become irritating.',
      'Avoid combining casually with strong acids on the same evening.',
      'Daily sunscreen is part of retinoid education because skin can be more sun-sensitive.',
      'Pregnancy and prescription routines should be discussed with a clinician before using retinoids.',
    ],
    routineNotes: [
      'Usually an evening treatment on dry skin, followed by moisturizer.',
      'Squalane or a ceramide cream is often used as a buffer in sample routines.',
    ],
    pairsOftenWith: ['squalane', 'ceramides', 'zinc-oxide'],
    wash: 'linear-gradient(165deg, #efe4f2 0%, #fbf8f4 50%, #e7efe8 100%)',
  },
  {
    slug: 'centella',
    name: 'Centella Asiatica',
    aka: 'Cica',
    monogram: 'CICA',
    category: 'soothing',
    summary: 'A botanical often included in calming, barrier-focused formulas.',
    description:
      'Centella asiatica, sometimes labeled cica, is a plant extract used in soothing moisturizers and serums. Skincare education discusses it for comfort and for the look of temporary redness. It is not a medical treatment for skin disease.',
    commonlyDiscussedFor: ['Comfort', 'Temporary redness', 'Barrier-focused routines'],
    cautions: [
      'Botanical extracts can still irritate some people. Fragrance-free formulas are a common preference for reactive skin.',
      '“Cica” on a label does not describe how much extract is present.',
    ],
    routineNotes: ['Often found in moisturizers used after cleansing or after a treatment step.'],
    pairsOftenWith: ['ceramides', 'hyaluronic-acid', 'niacinamide'],
    wash: 'linear-gradient(160deg, #e5f0e4 0%, #fbf8f4 55%, #e8eef2 100%)',
  },
  {
    slug: 'squalane',
    name: 'Squalane',
    aka: 'Lightweight lipid',
    monogram: 'SQ',
    category: 'barrier',
    summary: 'A stable, lightweight lipid used to soften skin and buffer stronger steps.',
    description:
      'Squalane is the stable form of squalene, a lipid educational texts describe as similar to oils found in skin. In routines it is used as a facial oil or as part of a moisturizer to reduce tightness. Most cosmetic squalane is plant-derived.',
    commonlyDiscussedFor: ['Dryness', 'Buffering retinoids', 'Makeup-like glow without a heavy balm'],
    cautions: [
      'A few drops are the usual educational suggestion. Heavy layers can feel greasy or contribute to congestion for some people.',
    ],
    routineNotes: ['Often the last evening step, or mixed into moisturizer.', 'Used in sample routines around retinol nights.'],
    pairsOftenWith: ['retinol', 'ceramides', 'hyaluronic-acid'],
    wash: 'linear-gradient(160deg, #f6edd9 0%, #fbf8f4 52%, #e7efe8 100%)',
  },
  {
    slug: 'glycolic-acid',
    name: 'Glycolic Acid',
    aka: 'AHA',
    monogram: 'AHA',
    category: 'exfoliant',
    summary: 'A water-soluble alpha hydroxy acid discussed for dull texture and surface glow.',
    description:
      'Glycolic acid is an alpha hydroxy acid. Guides describe it as working on the surface of the skin, which is why it is discussed for dullness and rough texture. It can increase sun sensitivity and irritation.',
    commonlyDiscussedFor: ['Dull-looking skin', 'Rough texture', 'Occasional smoothing step'],
    cautions: [
      'Leave-on acids and retinoids are often used on different nights.',
      'Skip exfoliating acids on broken, sunburned, or freshly irritated skin.',
      'Use sunscreen in the morning.',
    ],
    routineNotes: ['Commonly an evening product, a few times a week in beginner routines.'],
    pairsOftenWith: ['ceramides', 'hyaluronic-acid', 'zinc-oxide'],
    wash: 'linear-gradient(165deg, #f8e7dc 0%, #fbf8f4 50%, #efe8f4 100%)',
  },
  {
    slug: 'benzoyl-peroxide',
    name: 'Benzoyl Peroxide',
    aka: 'BPO',
    monogram: 'BPO',
    category: 'treatment',
    summary: 'An acne-care ingredient people often read about for blemish-prone areas.',
    description:
      'Benzoyl peroxide is widely discussed in acne education for use on blemish-prone skin. It can bleach fabric and can be drying. Cleansers, leave-on gels, and spot products are different experiences. This prototype does not recommend a strength.',
    commonlyDiscussedFor: ['Blemish-prone skin', 'Targeted spot care'],
    cautions: [
      'Dryness and irritation are common, especially with retinoids or strong acids.',
      'It can bleach towels and pillowcases.',
      'Persistent or cystic acne should be assessed by a clinician rather than stacked with more actives.',
    ],
    routineNotes: [
      'Many educational routines keep it away from retinol on the same evening.',
      'A simple moisturizer is often used to offset dryness.',
    ],
    pairsOftenWith: ['ceramides', 'niacinamide', 'zinc-oxide'],
    wash: 'linear-gradient(160deg, #f8e4dc 0%, #fbf8f4 54%, #e7efe8 100%)',
  },
  {
    slug: 'peptides',
    name: 'Peptides',
    aka: 'Signal and carrier peptides',
    monogram: 'PEP',
    category: 'treatment',
    summary: 'Short amino-acid chains used in moisturizers that focus on comfort and firm appearance.',
    description:
      'Peptides are short chains of amino acids. Skincare education groups many different peptides together, even though they are not interchangeable. In this prototype they represent a gentle, supportive serum or cream step rather than a single clinical result.',
    commonlyDiscussedFor: ['Supportive skincare', 'Comfort', 'Routines that want a non-acid treatment'],
    cautions: [
      'The word “peptide” on a label does not identify which peptide or how much is used.',
      'They are a cosmetic category, not a substitute for medical care.',
    ],
    routineNotes: ['Usually a serum before moisturizer, morning or evening.'],
    pairsOftenWith: ['hyaluronic-acid', 'ceramides', 'niacinamide'],
    wash: 'linear-gradient(160deg, #ece7f6 0%, #fbf8f4 50%, #e7efe8 100%)',
  },
  {
    slug: 'zinc-oxide',
    name: 'Zinc Oxide',
    aka: 'Mineral sunscreen filter',
    monogram: 'Zn',
    category: 'spf',
    summary: 'A mineral filter used in sunscreens to help protect skin from UV exposure.',
    description:
      'Zinc oxide is a mineral UV filter. Educational sunscreen guidance treats a broad-spectrum sunscreen as a daily morning step, especially when routines include acids, retinoids, or vitamin C. Tint and white cast depend on the formula.',
    commonlyDiscussedFor: ['Daily sun protection', 'Routines for uneven tone', 'Sensitive-skin sunscreen options'],
    cautions: [
      'Sunscreen needs an even layer to do the job described on its label. A thin swipe is a common gap.',
      'Reapplication outdoors is part of standard sun education.',
      'This page is not a recommendation of an SPF number for your situation.',
    ],
    routineNotes: ['The last step of a morning skincare routine, before makeup if you wear it.'],
    pairsOftenWith: ['vitamin-c', 'niacinamide', 'ceramides'],
    wash: 'linear-gradient(165deg, #f7f1e4 0%, #fbf8f4 48%, #e4eee6 100%)',
  },
]

export function getIngredient(slug: string) {
  return ingredients.find((item) => item.slug === slug)
}
