export interface FlavorItem {
  id: string
  label: string
}

export interface FlavorSubcategory {
  id: string
  label: string
  items: FlavorItem[]
}

export interface FlavorCategory {
  id: string
  label: string
  color: string
  subcategories: FlavorSubcategory[]
}

export const FLAVOR_CATEGORIES: FlavorCategory[] = [
  {
    id: 'fruity',
    label: 'Fruity',
    color: '#F28C28',
    subcategories: [
      {
        id: 'berry',
        label: 'Berry',
        items: [
          { id: 'blackberry', label: 'Blackberry' },
          { id: 'raspberry', label: 'Raspberry' },
          { id: 'blueberry', label: 'Blueberry' },
          { id: 'strawberry', label: 'Strawberry' },
        ],
      },
      {
        id: 'dried-fruit',
        label: 'Dried Fruit',
        items: [
          { id: 'raisin', label: 'Raisin' },
          { id: 'prune', label: 'Prune' },
        ],
      },
      {
        id: 'citrus',
        label: 'Citrus',
        items: [
          { id: 'lemon', label: 'Lemon' },
          { id: 'orange', label: 'Orange' },
          { id: 'lime', label: 'Lime' },
          { id: 'grapefruit', label: 'Grapefruit' },
        ],
      },
    ],
  },
  {
    id: 'floral',
    label: 'Floral',
    color: '#D97DB5',
    subcategories: [
      {
        id: 'floral-sub',
        label: 'Floral',
        items: [
          { id: 'rose', label: 'Rose' },
          { id: 'jasmine', label: 'Jasmine' },
          { id: 'chamomile', label: 'Chamomile' },
        ],
      },
      {
        id: 'black-tea-sub',
        label: 'Black Tea',
        items: [{ id: 'black-tea', label: 'Black Tea' }],
      },
    ],
  },
  {
    id: 'sweet',
    label: 'Sweet',
    color: '#D4B441',
    subcategories: [
      {
        id: 'sweet-sub',
        label: 'Sweet',
        items: [
          { id: 'vanilla', label: 'Vanilla' },
          { id: 'caramel', label: 'Caramel' },
          { id: 'honey', label: 'Honey' },
          { id: 'maple', label: 'Maple' },
          { id: 'brown-sugar', label: 'Brown Sugar' },
        ],
      },
    ],
  },
  {
    id: 'nutty-cocoa',
    label: 'Nutty/Cocoa',
    color: '#8B6336',
    subcategories: [
      {
        id: 'nutty',
        label: 'Nutty',
        items: [
          { id: 'hazelnut', label: 'Hazelnut' },
          { id: 'almond', label: 'Almond' },
          { id: 'peanut', label: 'Peanut' },
        ],
      },
      {
        id: 'cocoa-sub',
        label: 'Cocoa',
        items: [
          { id: 'chocolate', label: 'Chocolate' },
          { id: 'dark-chocolate', label: 'Dark Chocolate' },
        ],
      },
    ],
  },
  {
    id: 'spices',
    label: 'Spices',
    color: '#C4612A',
    subcategories: [
      {
        id: 'brown-spice',
        label: 'Brown Spice',
        items: [
          { id: 'cinnamon', label: 'Cinnamon' },
          { id: 'clove', label: 'Clove' },
          { id: 'nutmeg', label: 'Nutmeg' },
          { id: 'anise', label: 'Anise' },
        ],
      },
    ],
  },
  {
    id: 'roasted',
    label: 'Roasted',
    color: '#3D2B1F',
    subcategories: [
      {
        id: 'cereal',
        label: 'Cereal',
        items: [
          { id: 'malt', label: 'Malt' },
          { id: 'grain', label: 'Grain' },
        ],
      },
      {
        id: 'smoky-sub',
        label: 'Smoky',
        items: [
          { id: 'smoky', label: 'Smoky' },
          { id: 'tobacco', label: 'Tobacco' },
        ],
      },
      {
        id: 'burnt-sub',
        label: 'Burnt',
        items: [{ id: 'ashy', label: 'Ashy' }],
      },
    ],
  },
  {
    id: 'acidic',
    label: 'Acidic',
    color: '#6B9E5A',
    subcategories: [
      {
        id: 'citric-sub',
        label: 'Citric',
        items: [
          { id: 'lactic', label: 'Lactic' },
          { id: 'malic', label: 'Malic' },
          { id: 'citric-acid', label: 'Citric Acid' },
        ],
      },
      {
        id: 'fermented',
        label: 'Fermented',
        items: [
          { id: 'winey', label: 'Winey' },
          { id: 'fermented-sub', label: 'Fermented' },
          { id: 'over-ripe', label: 'Over-ripe' },
        ],
      },
    ],
  },
]

export function getAllFlavorIds(): string[] {
  return FLAVOR_CATEGORIES.flatMap(cat =>
    cat.subcategories.flatMap(sub => sub.items.map(item => item.id))
  )
}

export function getFlavorLabel(id: string): string | undefined {
  for (const cat of FLAVOR_CATEGORIES) {
    for (const sub of cat.subcategories) {
      const item = sub.items.find(i => i.id === id)
      if (item) return item.label
    }
  }
  return undefined
}
