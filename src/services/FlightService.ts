export type SearchQuery = {
  type: string
  cls: string
  from: string
  to: string
  depart: string
  return?: string
  adults: number
  children: number
  infants: number
}

export interface IFlightService {
  search(q: SearchQuery): Promise<any[]>
}

export class MockFlightService implements IFlightService {
  async search(q: SearchQuery){
    await new Promise(r=>setTimeout(r, 700))
    if(!q.from || !q.to) return []
    const id = Math.random().toString(36).slice(2,9)
    return Array.from({length:3}).map((_,i)=>({
      id: id + i,
      from: q.from,
      to: q.to,
      depart: q.depart || '',
      return: q.return || '',
      brand: ['FlyFast','CloudAir','AeroX'][i%3],
      price: (Math.floor(Math.random()*400)+100)
    }))
  }
}
