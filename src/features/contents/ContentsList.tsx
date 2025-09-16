import React, { useMemo, useState } from 'react'
import InfiniteScroll from 'react-infinite-scroll-component'
import { useAppSelector } from '../../hooks'
import SkeletonCard from '../../components/SkeletonCard'

export default function ContentsList(){
  const all = useAppSelector(s=>s.contents.items)
  const filtered = useAppSelector(s=>s.contents) // we'll compute via selector
  // To avoid reimplementing logic twice, call selectFiltered from slice via useSelector
  // but to keep bundle simple, compute here quickly using same logic
  const filters = useAppSelector(s=>s.contents.filters)

  const list = useMemo(()=>{
    let ft = all.filter(it => {
      const matchesPricing = filters.pricing.length === 0 || filters.pricing.includes(it.priceOption)
      const kw = filters.keyword.trim().toLowerCase()
      const matchesKeyword = !kw || it.title.toLowerCase().includes(kw) || it.userName.toLowerCase().includes(kw)
      const matchesMin = filters.minPrice === null || (it.price ?? 0) >= filters.minPrice
      const matchesMax = filters.maxPrice === null || (it.price ?? 0) <= filters.maxPrice
      return matchesPricing && matchesKeyword && matchesMin && matchesMax
    })
    switch(filters.sort){
      case 'high': ft = ft.sort((a,b)=> (b.price||0)-(a.price||0)); break
      case 'low': ft = ft.sort((a,b)=> (a.price||0)-(b.price||0)); break
      default: ft = ft.sort((a,b)=> a.title.localeCompare(b.title))
    }
    return ft
  }, [all, filters])

  const [visible, setVisible] = useState(20)
  const loadMore = ()=> setVisible(v=>Math.min(v+20, list.length))

  return (
    <InfiniteScroll
      dataLength={Math.min(visible, list.length)}
      next={loadMore}
      hasMore={visible < list.length}
      loader={<div style={{padding:10}}>Loading...</div>}
      scrollThreshold={0.9}
    >
      <div className="grid">
        {list.slice(0, visible).map(item=> (
          <div className="card" key={item.id}>
            <img src={item.photo} alt={item.title} />
            <div className="title">{item.title}</div>
            <div className="meta">{item.userName}</div>
            <div className="price">{item.priceOption === 'Paid' ? `$${item.price ?? '—'}` : item.priceOption}</div>
          </div>
        ))}
        {/* skeletons when loading or when no items */}
        {list.length === 0 && Array.from({length:8}).map((_,i)=>(<SkeletonCard key={i}/>))}
      </div>
    </InfiniteScroll>
  )
}