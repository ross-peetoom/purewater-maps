import { create } from 'zustand'
import type { Account, Lead, Case, Meeting, Opportunity } from '../types/sugar'

interface DataState {
  accounts: Account[]
  leads: Lead[]
  cases: Case[]
  meetings: Meeting[]
  opportunities: Opportunity[]
  oppsByAccount: Record<string, Opportunity[]>
  loading: boolean
  setData: (data: Partial<Omit<DataState, 'setData' | 'loading' | 'setLoading' | 'oppsByAccount'>>) => void
  setLoading: (loading: boolean) => void
}

export const useDataStore = create<DataState>((set) => ({
  accounts: [],
  leads: [],
  cases: [],
  meetings: [],
  opportunities: [],
  oppsByAccount: {},
  loading: false,
  setLoading: (loading) => set({ loading }),
  setData: (data) =>
    set((state) => {
      const opps = data.opportunities ?? state.opportunities
      const oppsByAccount = opps.reduce<Record<string, Opportunity[]>>((acc, opp) => {
        if (!acc[opp.account_id]) acc[opp.account_id] = []
        acc[opp.account_id].push(opp)
        return acc
      }, {})
      return { ...data, oppsByAccount }
    }),
}))
