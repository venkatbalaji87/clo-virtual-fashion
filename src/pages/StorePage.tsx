import React, { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../hooks'
import { fetchContents, setKeyword, setPricing, setSort, setPriceRange } from '../features/contents/contentsSlice'
import SearchBar from '../components/SearchBar'
import SortDropdown from '../components/SortDropdown'
import PriceSlider from '../components/PriceSlider'
import ContentsList from '../features/contents/ContentsList'
import { parseQuery, buildQuery } from '../utils/urlSync'
import FilterBar from '../components/FilterBar'

export default function StorePage(){
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const filters = useAppSelector(s=>s.contents.filters)

  // Load data once
  useEffect(()=>{ dispatch(fetchContents()) }, [dispatch])

  // On mount: read query params and set state (persistence without storage)
  useEffect(()=>{
    const q = parseQuery(location.search)
    if(q.pricing && q.pricing.length) dispatch(setPricing(q.pricing as any))
    if(q.keyword) dispatch(setKeyword(q.keyword))
    if(q.sort) dispatch(setSort(q.sort as any))
    if(typeof q.min === 'number' || typeof q.max === 'number') dispatch(setPriceRange({min:q.min,max:q.max}))
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[])

  // push state to url whenever filters change
  useEffect(()=>{
    const query = buildQuery({pricing:filters.pricing, keyword:filters.keyword, sort:filters.sort, min:filters.minPrice, max:filters.maxPrice})
    navigate({ pathname: location.pathname, search: query }, { replace: true })
  },[filters, navigate, location.pathname])

  return (
    <div className="app">
      <div className="header">
        <h1>CLO-SET Store</h1>
        
      </div>

      <div className="controls">
        <SearchBar />
        <div className="controls-row">
          <SortDropdown />
          <FilterBar />
          <PriceSlider />
        </div>
      </div>

      <div style={{marginTop:12}}>
        <ContentsList />
      </div>
    </div>
  )
}