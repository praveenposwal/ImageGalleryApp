import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

/**
 * Custom Typed Redux Hooks
 * 
 * Why do we use custom typed hooks (`useAppDispatch` and `useAppSelector`) instead of the raw, 
 * un-typed `useDispatch` and `useSelector` exported directly by react-redux?
 * 
 * 1. Type Safety on Selectors:
 *    Raw `useSelector` does not know anything about your application's store state shape. Without a 
 *    wrapper, you would have to write types manually in every component:
 *    `const likedImageIds = useSelector((state: RootState) => state.likes.likedImageIds)`
 *    `useAppSelector` solves this by pre-binding the `RootState` type. Inside components, you can write:
 *    `const likedImageIds = useAppSelector(state => state.likes.likedImageIds)` (with full autocomplete).
 * 
 * 2. Type Safety on Dispatching (Thunks/Actions):
 *    Raw `useDispatch` returns a generic dispatch function that does not understand asynchronous Redux thunks 
 *    or custom middleware configurations. `useAppDispatch` maps directly to our typed `AppDispatch` definition, 
 *    ensuring compiler errors catch invalid dispatch actions.
 * 
 * 3. Separation of Concerns:
 *    Should you choose to configure middleware or extend your store in `store.ts` later, your component files 
 *    will not require any updates since they only refer to these centralized wrappers.
 */
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
