export const categories = [
  {
    slug: 'instant-coffee',
    title: 'Instant Coffee',
    shortTitle: 'Instant Coffee',
    navLabel: 'Instant Coffee',
    description: 'Spray Dried, Agglomerated & Freeze Dried',
    intro:
      'Premium instant coffee manufactured for bulk B2B supply — available as spray-dried powder, agglomerated granules, and freeze-dried crystals.',
    image: '/products/instant-hero.jpg',
    cardImage:
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
  },
  {
    slug: 'flavoured-instant-coffee',
    title: 'Flavoured Instant Coffee',
    shortTitle: 'Flavoured Instant',
    navLabel: 'Flavoured Instant',
    description: 'Wide range of delicious flavours',
    intro:
      'Flavours available across spray-dried, agglomerated, and freeze-dried instant coffee formats for private label and bulk programmes.',
    image: '/products/flavoured-hero.jpg',
    cardImage:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80',
  },
  {
    slug: 'green-coffee-arabica',
    title: 'Green Coffee Beans — Arabica',
    shortTitle: 'Green Arabica',
    navLabel: 'Green Arabica',
    description: 'All grades available, MOQ — 50kg',
    intro:
      'Arabica green coffee beans in washed and unwashed grades. All grades available with packing options. MOQ — 50kg.',
    image: '/products/arabica-catalog.jpg',
    cardImage: '/products/arabica-catalog.jpg',
  },
  {
    slug: 'green-coffee-robusta',
    title: 'Green Coffee Beans — Robusta',
    shortTitle: 'Green Robusta',
    navLabel: 'Green Robusta',
    description: 'All grades available, MOQ — 50kg',
    intro:
      'Robusta green coffee beans in washed and unwashed grades. All grades available with packing options. MOQ — 50kg.',
    image: '/products/robusta-catalog.jpg',
    cardImage: '/products/robusta-catalog.jpg',
  },
  {
    slug: 'roasted-coffee-beans',
    title: 'Roasted Coffee Beans',
    shortTitle: 'Roasted Beans',
    navLabel: 'Roasted Beans',
    description: 'Arabica & Robusta, All grades, MOQ — 5kg',
    intro:
      'Arabica and Robusta — all grades available. Packed in 1kg bags or bulk. All roast profiles and blends offered. MOQ — 5kg.',
    image: '/products/roast-levels.jpg',
    cardImage: '/products/roast-levels.jpg',
  },
]

export const categoryMap = Object.fromEntries(categories.map((c) => [c.slug, c]))

/** Product catalog sourced from the brochure (brand-agnostic). */
export const catalog = {
  'instant-coffee': {
    sections: [
      {
        id: 'instant-types',
        title: 'Instant Coffee Types',
        products: [
          {
            id: 'spray-dried',
            name: 'Spray Dried Instant Coffee',
            image:
              'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80',
            summary: 'Fine powder for economical, everyday instant coffee.',
            details: [
              'Made by drying liquid coffee extract using hot air, turning it into a fine powder.',
              'Dissolves quickly in water.',
              'Commonly used in economical, everyday instant coffee products.',
            ],
          },
          {
            id: 'agglomerated',
            name: 'Agglomerated Instant Coffee',
            image:
              'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
            summary: 'Porous granules with improved solubility and aroma.',
            details: [
              'Made by clustering fine spray-dried coffee particles into large, porous granules.',
              'Improves solubility and reduces dust.',
              'Delivers a better aroma than regular spray-dried coffee.',
            ],
          },
          {
            id: 'freeze-dried',
            name: 'Freeze Dried Instant Coffee',
            image:
              'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=900&q=80',
            summary: 'Premium crystals that retain aroma and flavour.',
            details: [
              'Made by freezing brewed coffee and removing moisture under vacuum to preserve structure.',
              'Retains the most aroma and flavour.',
              'Offers a premium taste with fast dissolution.',
            ],
          },
        ],
      },
    ],
  },

  'flavoured-instant-coffee': {
    note: 'Flavours offered in Spray Dried, Agglomerated and Freeze Dried coffee.',
    sections: [
      {
        id: 'flavours',
        title: 'Flavours We Offer',
        products: [
          {
            id: 'bourbon-vanilla',
            name: 'Bourbon Vanilla',
            image: '/products/flavoured-hero.jpg',
            summary: 'Smooth vanilla profile for spray-dried, agglomerated & freeze-dried formats.',
          },
          {
            id: 'swiss-chocolate',
            name: 'Swiss Chocolate',
            image: '/products/flavoured-hero.jpg',
            summary: 'Rich chocolate notes across all instant formats.',
          },
          {
            id: 'himalayan-saffron',
            name: 'Himalayan Saffron',
            image: '/products/flavoured-hero.jpg',
            summary: 'Distinct saffron character for premium flavoured instant lines.',
          },
          {
            id: 'hawaiian-coconut',
            name: 'Hawaiian Coconut',
            image: '/products/flavoured-hero.jpg',
            summary: 'Tropical coconut flavour available in all three instant formats.',
          },
          {
            id: 'brazilian-hazelnut',
            name: 'Brazilian Hazelnut',
            image: '/products/flavoured-hero.jpg',
            summary: 'Nutty hazelnut profile for bulk and private-label programmes.',
          },
          {
            id: 'savoury-caramel',
            name: 'Savoury Caramel',
            image: '/products/flavoured-hero.jpg',
            summary: 'Caramel sweetness balanced for instant coffee applications.',
          },
          {
            id: 'irish-creme',
            name: 'Irish Creme',
            image: '/products/flavoured-hero.jpg',
            summary: 'Creamy Irish crème flavour across spray-dried to freeze-dried.',
          },
          {
            id: 'espresso',
            name: 'Espresso',
            image: '/products/instant-hero.jpg',
            summary: 'Bold espresso-style flavour for instant coffee ranges.',
          },
          {
            id: 'spicy-cinnamon',
            name: 'Spicy Cinnamon',
            image: '/products/flavoured-hero.jpg',
            summary: 'Warm cinnamon spice for seasonal and specialty SKUs.',
          },
        ],
      },
    ],
  },

  'green-coffee-arabica': {
    moq: 'MOQ — 50kg',
    note: 'All grade packing available.',
    sections: [
      {
        id: 'washed-arabica',
        title: 'Washed Arabica',
        products: [
          {
            id: 'mneb',
            name: 'MNEB',
            image: '/products/arabica-catalog.jpg',
            specs: ['Screen 19 (7.50mm)', 'Max. Defect 10'],
          },
          {
            id: 'plantation-aa',
            name: 'Plantation AA',
            image: '/products/arabica-catalog.jpg',
            specs: ['Screen 18 (7.10mm)', 'Max. Defect 25'],
          },
          {
            id: 'plantation-a',
            name: 'Plantation A',
            image: '/products/arabica-catalog.jpg',
            specs: ['Screen 17 (6.65mm)', 'Max. Defect 32'],
          },
          {
            id: 'plantation-b',
            name: 'Plantation B',
            image: '/products/arabica-catalog.jpg',
            specs: ['Screen 15 (5.90mm)', 'Max. Defect 45'],
          },
          {
            id: 'plantation-pb',
            name: 'Plantation PB',
            image: '/products/arabica-catalog.jpg',
            specs: ['Screen 13 (5.00mm)', 'Max. Defect 19'],
          },
          {
            id: 'plantation-c',
            name: 'Plantation C',
            image: '/products/arabica-catalog.jpg',
            specs: ['Screen 13 (5.00mm)', 'Max. Defect 80'],
          },
        ],
      },
      {
        id: 'unwashed-arabica',
        title: 'Unwashed Arabica',
        products: [
          {
            id: 'arabica-cherry-aa',
            name: 'Arabica Cherry AA',
            image: '/products/arabica-catalog.jpg',
            specs: ['Screen 18 (7.10mm)', 'Max. Defect 30'],
          },
          {
            id: 'arabica-cherry-a',
            name: 'Arabica Cherry A',
            image: '/products/arabica-catalog.jpg',
            specs: ['Screen 17 (6.65mm)', 'Max. Defect 30'],
          },
          {
            id: 'arabica-cherry-ab',
            name: 'Arabica Cherry AB',
            image: '/products/arabica-catalog.jpg',
            specs: ['Screen 15 (5.90mm)', 'Max. Defect 40'],
          },
          {
            id: 'arabica-cherry-pb',
            name: 'Arabica Cherry PB',
            image: '/products/arabica-catalog.jpg',
            specs: ['Screen 13 (5.00mm)', 'Max. Defect 18'],
          },
          {
            id: 'arabica-cherry-c',
            name: 'Arabica Cherry C',
            image: '/products/arabica-catalog.jpg',
            specs: ['Screen 13 (5.00mm)', 'Max. Defect 80'],
          },
        ],
      },
    ],
  },

  'green-coffee-robusta': {
    moq: 'MOQ — 50kg',
    note: 'All grade packing available.',
    sections: [
      {
        id: 'washed-robusta',
        title: 'Washed Robusta',
        products: [
          {
            id: 'robusta-kaapi-royale-18',
            name: 'Robusta Kaapi Royale Screen 18',
            image: '/products/robusta-catalog.jpg',
            specs: ['Screen 18 (7.10mm)', 'Max. Defect 20'],
          },
          {
            id: 'robusta-kaapi-royale-17',
            name: 'Robusta Kaapi Royale Screen 17',
            image: '/products/robusta-catalog.jpg',
            specs: ['Screen 17 (6.70mm)', 'Max. Defect 25'],
          },
          {
            id: 'robusta-parchment-ab',
            name: 'Robusta Parchment AB',
            image: '/products/robusta-catalog.jpg',
            specs: ['Screen 15 (5.90mm)', 'Max. Defect 25'],
          },
          {
            id: 'robusta-parchment-pb',
            name: 'Robusta Parchment PB',
            image: '/products/robusta-catalog.jpg',
            specs: ['Screen 13 (5.00mm)', 'Max. Defect 30'],
          },
          {
            id: 'robusta-parchment-c',
            name: 'Robusta Parchment C',
            image: '/products/robusta-catalog.jpg',
            specs: ['Screen 13 (5.00mm)', 'Max. Defect 35'],
          },
        ],
      },
      {
        id: 'unwashed-robusta',
        title: 'Unwashed Robusta',
        products: [
          {
            id: 'robusta-cherry-aaa',
            name: 'Robusta Cherry AAA',
            image: '/products/robusta-catalog.jpg',
            specs: ['Screen 19 (7.50mm)', 'Max. Defect 25'],
          },
          {
            id: 'robusta-cherry-aa',
            name: 'Robusta Cherry AA',
            image: '/products/robusta-catalog.jpg',
            specs: ['Screen 18 (7.10mm)', 'Max. Defect 25'],
          },
          {
            id: 'robusta-cherry-a',
            name: 'Robusta Cherry A',
            image: '/products/robusta-catalog.jpg',
            specs: ['Screen 17 (6.65mm)', 'Max. Defect 25'],
          },
          {
            id: 'robusta-cherry-ab',
            name: 'Robusta Cherry AB',
            image: '/products/robusta-catalog.jpg',
            specs: ['Screen 15 (5.90mm)', 'Max. Defect 35'],
          },
          {
            id: 'robusta-cherry-clean-bulk-1',
            name: 'Robusta Cherry Clean Bulk 1',
            image: '/products/robusta-catalog.jpg',
            specs: ['Screen 13 (5.00mm)', 'Max. Defect 45'],
          },
          {
            id: 'robusta-cherry-clean-bulk-2',
            name: 'Robusta Cherry Clean Bulk 2',
            image: '/products/robusta-catalog.jpg',
            specs: ['Screen 13 (5.00mm)', 'Max. Defect 45'],
          },
        ],
      },
    ],
  },

  'roasted-coffee-beans': {
    moq: 'MOQ — 5kg',
    note: 'Arabica and Robusta: all grades available. Packing in 1kg bags or bulk packing. All kinds of roasts and blends offered.',
    sections: [
      {
        id: 'roast-levels',
        title: 'Roast Levels & Profiles',
        products: [
          {
            id: 'green-beans',
            name: 'Green Beans',
            image: '/products/roast-green.jpg',
            summary: 'Unroasted starting point before the drying and roast curve.',
          },
          {
            id: 'drying-phase',
            name: 'Drying Phase',
            image: '/products/roast-drying.jpg',
            summary:
              'Beans undergo an endothermic process until moisture evaporates, signifying first crack.',
          },
          {
            id: 'cinnamon-roast',
            name: 'Cinnamon Roast',
            image: '/products/roast-cinnamon.jpg',
            summary:
              'Very light roast immediately at first crack. Sweetness underdeveloped, with toasted grain, grassy flavours, and sharp acidity.',
          },
          {
            id: 'new-england-roast',
            name: 'New England Roast',
            image: '/products/roast-new-england.jpg',
            summary:
              'Moderate light brown, still mottled. Highlights origin characteristics and complex acidity.',
          },
          {
            id: 'american-roast',
            name: 'American Roast',
            image: '/products/roast-american.jpg',
            summary:
              'Medium light brown, developed during first crack. Acidity slightly muted; origin character preserved.',
          },
          {
            id: 'city-roast',
            name: 'City Roast',
            image: '/products/roast-city.jpg',
            summary:
              'Medium brown, common for specialty coffee. Good for origin character with noticeable roast character.',
          },
          {
            id: 'full-city-roast',
            name: 'Full City Roast',
            image: '/products/roast-full-city.jpg',
            summary:
              'Medium dark brown with occasional oil sheen. Roast character prominent; beginning of second crack.',
          },
          {
            id: 'vienna-roast',
            name: 'Vienna Roast',
            image: '/products/roast-vienna.jpg',
            summary:
              'Moderate dark brown with light surface oil. Bittersweet caramel flavour; acidity muted. Mid second crack.',
          },
          {
            id: 'french-roast',
            name: 'French Roast',
            image: '/products/roast-french.jpg',
            summary:
              'Dark brown, shiny with oil, burnt undertones. Acidity diminished; roast character dominant.',
          },
          {
            id: 'italian-roast',
            name: 'Italian Roast',
            image: '/products/roast-italian.jpg',
            summary:
              'Nearly black and shiny. Burnt tones more distinct, acidity nearly eliminated, thinner body.',
          },
        ],
      },
    ],
  },
}

export function getCategory(slug) {
  return categoryMap[slug] || null
}

export function getCatalog(slug) {
  return catalog[slug] || null
}
