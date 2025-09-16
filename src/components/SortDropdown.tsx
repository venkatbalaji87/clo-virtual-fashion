import React from 'react'
import { useAppDispatch, useAppSelector } from '../hooks'
import { setSort } from '../features/contents/contentsSlice'

export default function SortDropdown(){
  const dispatch = useAppDispatch()
  const sort = useAppSelector(s=>s.contents.filters.sort)
  return (
    <select className="btn" value={sort} onChange={(e)=>dispatch(setSort(e.target.value as any))}  style={{ maxWidth: "200px" }}>
      <option value="name">Item Name (Default)</option>
      <option value="high">Higher Price</option>
      <option value="low">Lower Price</option>
    </select>
  )
}