import { configureStore } from '@reduxjs/toolkit';
import likesReducer from './slices/likesSlice';

/**
 * Redux Store Configuration
 * 
 * Architectural Boundary: Remote Server State vs. Local Client State
 * 
 * Notice that we are NOT storing the image list or gallery entries here.
 * This is a crucial design boundary:
 * 
 * 1. Server Data (Apollo Cache): The list of images retrieved from our GraphQL layer
 *    is managed entirely by Apollo Client's normalized cache. Apollo handles query execution, 
 *    in-memory caching, offline state, page-fetching, and error status out-of-the-box.
 *    Duplicating this data into Redux would require unnecessary selectors, reducers, actions, 
 *    and manual synchronization logic, opening the door to caching synchronization bugs.
 * 
 * 2. Client UI State (Redux Store): Redux is strictly used for global, client-only UI state
 *    that isn't backed by a database server—in this case, tracking which image IDs the user 
 *    has liked during their local session.
 * 
 * Android analogy: This is similar to separating your remote server data caching (handled 
 * by Room database as an offline cache for Retrofit) from localized UI configuration state 
 * (handled in ViewModels/SavedStateHandles). However, unlike Android's screen-scoped ViewModels, 
 * Redux is a single app-wide global database accessible by any component.
 */
export const store = configureStore({
  reducer: {
    likes: likesReducer,
  },
});

// Exporting types for static compile checks and autocomplete
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
