import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSequence, withSpring } from 'react-native-reanimated';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { toggleLike } from '../redux/slices/likesSlice';

interface LikeButtonProps {
  imageId: string;
  likes: number;
}

/**
 * Animated LikeButton Component
 * 
 * Concept: Worklets and Threading in Reanimated
 * In raw React Native animations, the animation calculations have to travel back and forth over 
 * the asynchronous RN Bridge between the JS Thread and the Native UI Thread, leading to dropped frames 
 * if the JS Thread is blocked (e.g., loading database states or triggering heavy Redux state updates).
 * 
 * Reanimated solves this by using "worklets" — small JavaScript functions compiled at build time 
 * (via the Babel plugin) to run synchronously on a separate UI thread. 
 * 
 * Here:
 * - `useSharedValue` allocates an animatable reference (`scale`) directly on the UI thread.
 * - `useAnimatedStyle` constructs style rules calculated on the UI thread, bypassing React's render engine.
 * - When tapped, if the user is liking (going from false to true), we trigger a bouncy animation 
 *   sequence (scale 1 -> 1.4 -> 1) using `withSpring` to give a polished tactile response.
 */
export const LikeButton = React.memo(({ imageId, likes }: LikeButtonProps) => {
  const dispatch = useAppDispatch();
  const isLiked = useAppSelector(state => state.likes.likedImageIds.includes(imageId));
  const currentLikesCount = isLiked ? likes + 1 : likes;

  // Allocates animatable value on the UI thread
  const scale = useSharedValue(1);

  // Style mapper calculated on the UI thread
  const heartAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const handleLikePress = () => {
    // Only pulse when turning liked state ON (unliked -> liked)
    if (!isLiked) {
      scale.value = withSequence(
        // Quick expansion with a bouncy spring
        withSpring(1.4, { damping: 4, stiffness: 200 }),
        // Return to baseline
        withSpring(1)
      );
    }
    
    // Normal Redux dispatch to update client state
    dispatch(toggleLike(imageId));
  };

  return (
    <TouchableOpacity 
      style={[styles.likeButton, isLiked && styles.likeButtonActive]} 
      onPress={handleLikePress}
      activeOpacity={0.7}
    >
      <Animated.Text style={[styles.heartIcon, heartAnimatedStyle]}>
        {isLiked ? '❤️' : '🤍'}
      </Animated.Text>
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
