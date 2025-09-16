import React from 'react'
import { useAppDispatch, useAppSelector } from '../hooks'
import { setKeyword } from '../features/contents/contentsSlice'

export default function SearchBar(){
  const dispatch = useAppDispatch()
  const keyword = useAppSelector(s=>s.contents.filters.keyword)
  return (
    <input
      aria-label="search"
      className="search btn"
      placeholder="Search by title or username..."
      value={keyword}
      onChange={(e)=>dispatch(setKeyword(e.target.value))}
    />
  )
}