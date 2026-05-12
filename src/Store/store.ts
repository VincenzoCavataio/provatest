import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { createTaskSlice, type TaskSlice } from "./createTaskSlice";
import { createFilterSlice, type FilterSlice } from "./createFilterSlice";

export type State = TaskSlice & FilterSlice;

export const useStore = create<State>()(devtools((...args) => ({
    ...createTaskSlice(...args),
    ...createFilterSlice(...args),
})))
