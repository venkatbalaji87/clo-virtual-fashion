export type PricingOption = 'Paid' | 'Free' | 'View Only'



export interface ContentItem{
    id: string
    title: string
    userName: string
    priceOption: PricingOption
    price?: number
    photo: string
  }