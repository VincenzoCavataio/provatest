// createFilterSlice.ts
import type { StateCreator } from 'zustand'

export interface FilterSlice {
  filterValue: string
  setFilterValue: (filterValue: string) => void
}

export const createFilterSlice: StateCreator<FilterSlice> = (set) => ({
  filterValue: '',
  setFilterValue: (filterValue) => set({ filterValue }),
})
