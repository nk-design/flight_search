# Entravel Home Task — Flight Search

## What is included
- React + TypeScript single-page app (Vite)
- Search bar with: flight type, class, from/to, dates, passengers
- URL-synced search state (query params)
- Mocked flight results fetched through a service (simulated network)
- Simple DI container to inject services and white-label config
- Zustand store for shared state
- Accessible markup and responsive minimal brutalist UI
- SEO-conscious meta and document title updates
- Performance conscious: code split ready, lightweight deps

## How to run
1. Install node (>=18) and npm
2. `npm install`
3. `npm run dev`
4. Open http://localhost:5173

## Architecture notes
- `src/di/container.tsx` provides a DI context. Swap `MockFlightService` with a real implementation per-client.
- White-label: inject config via DIProvider. To serve google.flights.com create another provider instance that sets `whiteLabel: true`, `brandName` and optionally a custom `flightService`.
- URL state sync: search parameters are read on load and written on change to `window.history.replaceState`.
- Search results are fetched via `flightService.search(q)` allowing easy mocking or real backend integration.

## Files of interest
- src/components/SearchBar.tsx
- src/services/FlightService.ts
- src/di/container.tsx
- src/stores/searchStore.ts

## And I had to create a simple proxy so that autofilling API could evade a CORS error and work fine
That proxy is in the server.js file and also starts with `npm run dev` due to concurrently

**update. I have added api/flights for vercel deployment so that we won't need concurrently and server for autofilling

## Also regarding the white label feature 
If you want to use DI and white label you can use DI config in container file and ajust main file to your needs. For example for google users - 

const isGoogle = window.location.host.includes('google.flights.com')

<DIProvider overrides={{
  config: { whiteLabel: isGoogle, brandName: isGoogle ? 'Google Flights' : 'Entravel' },
  renderSearchExtras: isGoogle ? GoogleExtras : undefined,
  banner: isGoogle ? <div className="wl-banner">Announcement for Google users</div> : undefined
}}>
  <App />
</DIProvider>

Plugin for DI - 

export default function GoogleExtras(){
  return (
    <div style={{display:'flex',gap:12,alignItems:'center'}}>
      <label style={{fontWeight:700, color:'#666', fontSize:12}}>Google option</label>
      <input placeholder="Extra param" style={{padding:'8px 10px',borderRadius:8,border:'1px solid #e6e6e6'}} />
    </div>
  )
}
