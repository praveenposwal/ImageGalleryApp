import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { toggleLike } from '../redux/slices/likesSlice';

interface LikeButtonProps {
  imageId: string;
  likes: number;
}

/**
 * Reusable LikeButton Component
 * 
 * Why extract this component?
 * DRY (Don't Repeat Yourself) Refactor:
 * We now need the exact same like button behavior and styling in both the grid list items (ImageCard)
 * and the individual DetailsScreen. Instead of copy-pasting the selectors, dispatches, and styling sheets
 * in two places, we abstract it.
 * 
 * Android Analogy: This is equivalent to creating a shared Custom View or modular ViewHolder binding helper.
 * Since both screen components hook into the same Redux database, this shared component can subscribe 
 * to global store changes independently without needing state props to be drilled down from the parent screens.
 */
export const LikeButton = React.memo(({ imageId, likes }: LikeButtonProps) => {
  const dispatch = useAppDispatch();
  const isLiked = useAppSelector(state => state.likes.likedImageIds.includes(imageId));
  const currentLikesCount = isLiked ? likes + 1 : likes;

  return (
    <TouchableOpacity 
      style={[styles.likeButton, isLiked && styles.likeButtonActive]} 
      onPress={() => dispatch(toggleLike(imageId))}
      activeOpacity={0.7}
    >
      <Text style={styles.heartIcon}>{isLiked ? '❤️' : '🤍'}</Text>
      <Text style={[styles.likeCount, isLiked && styles.likeCountActive]}>
        {currentLikesCount}
      </Text>
    </TouchableOpacity>
  );
});

LikeButton.displayName = 'LikeButton';

const styles = StyleSheet.create({
  likeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 6,
    backgroundColor: '#334155', // Slate background for dark mode aesthetics
    alignSelf: 'flex-start',
  },
  likeButtonActive: {
    backgroundColor: '#FCA5A5', // Light red background when liked
  },
  heartIcon: {
    fontSize: 14,
  },
  likeCount: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#94A3B8',
    marginLeft: 6,
  },
  likeCountActive: {
    color: '#EF4444', // Vibrant red text color when liked
  },
});
