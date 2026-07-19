import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Defining the shape of our local likes slice state
interface LikesState {
  likedImageIds: string[];
}

const initialState: LikesState = {
  likedImageIds: [],
};

export const likesSlice = createSlice({
  name: 'likes',
  initialState,
  reducers: {
    // Reducer to toggle liking/unliking an image ID.
    // Why RTK uses direct mutation patterns: Under the hood, RTK uses the Immer library.
    // This allows us to write "mutating" code (like push and splice) safely because Immer translates
    // them into immutable copy updates. This is a massive DX improvement over raw Redux.
    toggleLike: (state, action: PayloadAction<string>) => {
      const imageId = action.payload;
      const index = state.likedImageIds.indexOf(imageId);
      if (index === -1) {
        state.likedImageIds.push(imageId);
      } else {
        state.likedImageIds.splice(index, 1);
      }
    },
  },
});

export const { toggleLike } = likesSlice.actions;
export default likesSlice.reducer;
