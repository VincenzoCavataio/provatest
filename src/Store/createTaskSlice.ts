// createTaskSlice.ts
import type { Task } from '../Types'
import type { StateCreator } from 'zustand'

export interface TaskSlice {
  tasks: Task[]
  setTasks: (tasks: Task[]) => void
}

export const createTaskSlice: StateCreator<TaskSlice> = (set) => ({
  tasks: [],
  setTasks: (tasks) => set({ tasks }),
})
