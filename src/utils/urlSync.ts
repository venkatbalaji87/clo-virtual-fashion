import { createSearchParams } from 'react-router-dom'

export function parseQuery(search: string){
  const params = new URLSearchParams(search)
  const pricing = params.get('pricing')
  const keyword = params.get('keyword') || ''
  const sort = params.get('sort') || 'name'
  const min = params.get('min')
  const max = params.get('max')
  return { pricing: pricing ? pricing.split(',') : [], keyword, sort, min: min?Number(min):null, max: max?Number(max):null }
}

export function buildQuery(q:{pricing?:string[];keyword?:string;sort?:string;min?:number|null;max?:number|null}){
  const params: any = {}
  if(q.pricing && q.pricing.length) params.pricing = q.pricing.join(',')
  if(q.keyword) params.keyword = q.keyword
  if(q.sort) params.sort = q.sort
  if(typeof q.min === 'number') params.min = String(q.min)
  if(typeof q.max === 'number') params.max = String(q.max)
  return createSearchParams(params).toString()
}