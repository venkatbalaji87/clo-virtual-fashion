import React from 'react'
import { PricingOption } from '../types'
import { useAppDispatch, useAppSelector } from '../hooks'
import { setPricing, resetFilters, setPriceRange } from '../features/contents/contentsSlice'

const OPTIONS: PricingOption[] = ['Paid','Free','View Only']

export default function FilterBar(){
  const dispatch = useAppDispatch()
  const pricing = useAppSelector(s=>s.contents.filters.pricing)
  const min = useAppSelector(s=>s.contents.filters.minPrice)
  const max = useAppSelector(s=>s.contents.filters.maxPrice)

  const toggle = (opt:PricingOption)=>{
    const next = pricing.includes(opt) ? pricing.filter(p=>p!==opt) : [...pricing,opt]
    dispatch(setPricing(next))
    // if Paid removed, reset price range
    if(!next.includes('Paid')) dispatch(setPriceRange({min:null,max:null}))
  }

  return (
    <div className="filter-bar">
      <button className="btn" onClick={()=>dispatch(resetFilters())}>Reset</button>
    </div>
  )
}