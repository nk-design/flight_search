import React, { createContext, useContext } from 'react'
import { MockFlightService, IFlightService } from '../services/FlightService'

export type WhiteLabelConfig = {
  whiteLabel: boolean
  brandName?: string
  host?: string
}

export type DI = {
  flightService: IFlightService
  config: WhiteLabelConfig
  renderSearchExtras?: React.ComponentType
  banner?: React.ReactNode
}

const ctx = createContext<DI | null>(null)

type Props = {
  children: React.ReactNode
  overrides?: Partial<DI>
}

export function DIProvider({ children, overrides }: Props){
  const host = typeof window !== 'undefined' ? window.location.host : 'localhost'
  const defaultConfig: WhiteLabelConfig = {
    whiteLabel: false,
    brandName: 'Entravel',
    host
  }

  const di: DI = {
    flightService: new MockFlightService(),
    config: { ...defaultConfig, ...(overrides?.config || {}) },
    renderSearchExtras: overrides?.renderSearchExtras,
    banner: overrides?.banner
  }

  return <ctx.Provider value={di}>{children}</ctx.Provider>
}

export function useDI(){
  const v = useContext(ctx)
  if(!v) throw new Error('DI missing — wrap app with DIProvider')
  return v
}
