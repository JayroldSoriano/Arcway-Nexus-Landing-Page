import { create } from 'zustand'

/**
 * Landing ViewModel State
 */
interface LandingViewModelState {
  // Can add landing page specific state here
  // e.g., scroll position, active section, etc.
}

/**
 * Landing ViewModel Actions
 */
interface LandingViewModelActions {
  // Can add landing page specific actions here
}

/**
 * Landing ViewModel Store
 */
export type LandingViewModelStore = LandingViewModelState & LandingViewModelActions

export const useLandingViewModel = create<LandingViewModelStore>(() => ({
  // Initial state
}))

