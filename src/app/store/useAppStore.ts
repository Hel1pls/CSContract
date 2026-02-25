import { create } from 'zustand'

interface StoreState {
	counter: number
	incrementCounter: () => void
	decrementCounter: () => void
	resetCounter: () => void
}

export const useAppStore = create<StoreState>(set => ({
	counter: 0,
	incrementCounter: () => set(state => ({ counter: state.counter + 1 })),
	decrementCounter: () => set(state => ({ counter: state.counter - 1 })),
	resetCounter: () => set({ counter: 0 }),
}))
