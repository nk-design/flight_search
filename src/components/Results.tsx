import React from 'react'
export default function Results({ items }:{items: any[]|null}){
  if(items === null) return <div className="loading" role="status">Loading…</div>
  if(!items || items.length === 0) return <div className="empty">No flights found</div>
  return (
    <ul className="results" role="list">
      {items.map((r:any)=>(
        <li key={r.id} className="card" tabIndex={0}>
          <div className="route">
            <div className="city">{r.from} → {r.to}</div>
            <div className="dates">{r.depart}{r.return ? ` — ${r.return}` : ''}</div>
          </div>
          <div className="meta">
            <div>{r.brand}</div>
            <div className="price">${r.price}</div>
          </div>
        </li>
      ))}
    </ul>
  )
}
