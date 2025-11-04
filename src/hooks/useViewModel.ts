/**
 * Generic ViewModel hook pattern
 * This can be extended for other ViewModels following the same pattern
 */

import { StoreApi, UseBoundStore } from 'zustand'

/**
 * Generic hook pattern for ViewModels
 * This provides a consistent interface for connecting Views to ViewModels
 */
export function createViewModelHook<T extends UseBoundStore<StoreApi<any>>>(
  useStore: T
) {
  return useStore
}

