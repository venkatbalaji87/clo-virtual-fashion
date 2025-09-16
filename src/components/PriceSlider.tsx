/** @jsxImportSource react */
import React from 'react'
import Slider from 'rc-slider'
import 'rc-slider/assets/index.css'
import { useAppDispatch, useAppSelector } from '../hooks'
import { setPriceRange } from '../features/contents/contentsSlice'

export default function PriceSlider(){
  const dispatch = useAppDispatch()
  const pricing = useAppSelector(s=>s.contents.filters.pricing)
  const min = useAppSelector(s=>s.contents.filters.minPrice)
  const max = useAppSelector(s=>s.contents.filters.maxPrice)

  const disabled = !pricing.includes('Paid')
  const value = [min ?? 0, max ?? 999]

  return (
    <div className="slider-root">
      <div style={{display:'flex',justifyContent:'space-between',fontSize:12,marginBottom:6}}>
        <div>{disabled ? 'Min' : (min ?? 0)}</div>
        <div>{disabled ? 'Max' : (max ?? 999)}</div>
      </div>
      <Slider
        range
        min={0}
        max={999}
        allowCross={false}
        value={value}
        disabled={disabled}
        onChange={(vals:any)=>dispatch(setPriceRange({min:vals[0],max:vals[1]}))}
      />
    </div>
  )
}