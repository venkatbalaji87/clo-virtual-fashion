import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import axios from 'axios'
import { ContentItem, PricingOption } from '../../types'
import { RootState } from '../../store'


function normalizePriceOption(val: string | null | undefined, price?: number): PricingOption {

  if (!val) return price ? "Paid" : "Free";

  const lower = val.toLowerCase();
  if (lower.includes("paid")) return "Paid";
  if (lower.includes("free")) return "Free";
  if (lower.includes("view")) return "View Only";

  return price ? "Paid" : "Free"; // fallback
}

export const fetchContents = createAsyncThunk('contents/fetch', async () => {
  const res = await axios.get<ContentItem[]>('https://closet-recruiting-api.azurewebsites.net/api/data')
  // normalize: API returns property names - adapt if necessary
  return res.data.map((d:any) => (
    console.log(d),
    {
    
    id: String(d.id ?? d._id ?? Math.random()),
    title: d.title || d.name || '',
    userName: d.userName || d.user || d.username || d.writer || 'Unknown',
    priceOption: normalizePriceOption(d.priceOption, d.price),
    price: d.price ?? (d.amount ?? null),
    photo: d.photo || d.image || d.thumbnail || 'https://picsum.photos/400/300?random=' + Math.floor(Math.random()*1000)
  }))
})

interface FilterState{
  pricing: PricingOption[]
  keyword: string
  sort: 'name'|'high'|'low'
  minPrice: number | null
  maxPrice: number | null
}

const initialState = {
  items: [] as ContentItem[],
  status: 'idle',
  error: null as string | null,
  filters: {
    pricing: [] as PricingOption[],
    keyword: '',
    sort: 'name',
    minPrice: null,
    maxPrice: null
  } as FilterState
}

const slice = createSlice({
  name: 'contents',
  initialState,
  reducers: {
    setPricing(state, action: PayloadAction<PricingOption[]>){
      state.filters.pricing = action.payload
    },
    setKeyword(state, action: PayloadAction<string>){ state.filters.keyword = action.payload },
    setSort(state, action: PayloadAction<FilterState['sort']>){ state.filters.sort = action.payload },
    setPriceRange(state, action: PayloadAction<{min:number|null;max:number|null}>){ state.filters.minPrice = action.payload.min; state.filters.maxPrice = action.payload.max },
    resetFilters(state){ state.filters = { pricing: [], keyword: '', sort: 'name', minPrice: null, maxPrice: null } }
  },
  extraReducers(builder){
    builder.addCase(fetchContents.pending, (s)=>{ s.status='loading' })
    builder.addCase(fetchContents.fulfilled, (s, a)=>{ s.status='succeeded'; s.items = a.payload })
    builder.addCase(fetchContents.rejected, (s, a)=>{ s.status='failed'; s.error = String(a.error) })
  }
})

export const { setPricing, setKeyword, setSort, setPriceRange, resetFilters } = slice.actions
export default slice.reducer

export const selectFiltered = (state: RootState) => {
  const { items, filters } = state.contents
  const ft = items.filter(it => {
    const matchesPricing = filters.pricing.length === 0 || filters.pricing.includes(it.priceOption)
    const kw = filters.keyword.trim().toLowerCase()
    const matchesKeyword = !kw || (it.title.toLowerCase().includes(kw) || it.userName.toLowerCase().includes(kw))
    const matchesMin = filters.minPrice === null || (it.price ?? 0) >= filters.minPrice
    const matchesMax = filters.maxPrice === null || (it.price ?? 0) <= filters.maxPrice
    return matchesPricing && matchesKeyword && matchesMin && matchesMax
  })

  switch(filters.sort){
    case 'high': return ft.sort((a,b)=> (b.price||0) - (a.price||0))
    case 'low': return ft.sort((a,b)=> (a.price||0) - (b.price||0))
    default: return ft.sort((a,b)=> a.title.localeCompare(b.title))
  }
}