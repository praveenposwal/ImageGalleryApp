import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { toggleLike } from '../redux/slices/likesSlice';

interface ImageCardProps {
  item: {
    id: string;
    imageUrl: string;
    title: string;
    author: string;
    likes: number;
  };
}

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Gallery'>;

/**
 * ImageCard - Grid list item component.
 * 
 * Why React.memo?
 * Android Analogy: In a RecyclerView, when state changes, RecyclerView recycling mechanism ensures 
 * only updated rows are rebinded. React, by default, will trigger a re-render of *all* items in the list 
 * if the parent (GalleryScreen) re-renders (e.g. during a page-level state update).
 * Wrapping ImageCard in React.memo forces a shallow comparison of its props. If the `item` prop does 
 * not change, React will completely bypass re-rendering this card. This mimics RecyclerView's ViewHolder 
 * binding efficiency.
 */
export const ImageCard = React.memo(({ item }: ImageCardProps) => {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useAppDispatch();
  
  /**
   * Why read Redux likes state inside the card rather than passing it as a prop from GalleryScreen?
   * 
   * Localized Subscriptions:
   * If we passed `isLiked` as a prop from GalleryScreen, then toggling a single like would change 
   * GalleryScreen's state/props. This would cause GalleryScreen to force a re-evaluation of *every* 
   * item in the FlatList.
   * By calling `useAppSelector` directly inside the ImageCard, this component establishes a direct 
   * subscription to the Redux store for its specific image ID. When `likedImageIds` updates:
   * 1. React-Redux evaluates the selector for every card.
   * 2. For cards that don't match the toggled ID, the selector returns the same value (false/true). 
   *    React-Redux skips rendering them.
   * 3. ONLY the card that was toggled receives a new boolean value, triggering a re-render of just 
   *    that card. This is highly efficient.
   */
  const isLiked = useAppSelector(state => state.likes.likedImageIds.includes(item.id));
  
  // Combined client + server state
  const currentLikesCount = isLiked ? item.likes + 1 : item.likes;

  const handleCardPress = () => {
    // Android Analogy: Intent intent = new Intent(context, DetailsActivity::class.java).putExtra("imageId", item.id)
    navigation.navigate('Details', { imageId: item.id });
  };

  const handleLikePress = () => {
    dispatch(toggleLike(item.id));
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handleCardPress} activeOpacity={0.9}>
      <Image source={{ uri: item.imageUrl }} style={styles.image} resizeMode="cover" />
      <View style={styles.infoContainer}>
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.author} numberOfLines={1}>
          by {item.author}
        </Text>
        
        <TouchableOpacity 
          style={[styles.likeButton, isLiked && styles.likeButtonActive]} 
          onPress={handleLikePress}
          activeOpacity={0.7}
        >
          <Text style={styles.heartIcon}>{isLiked ? '❤️' : '🤍'}</Text>
          <Text style={[styles.likeCount, isLiked && styles.likeCountActive]}>
            {currentLikesCount}
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
});

ImageCard.displayName = 'ImageCard';

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 6,
    backgroundColor: '#1E293B', // Rich, modern dark slate card background
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  image: {
    width: '100%',
    aspectRatio: 1, // Forces the image to remain perfectly square, avoiding layout distortion
    backgroundColor: '#334155', // Placeholder slate color
  },
  infoContainer: {
    padding: 10,
  },
  title: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#F8FAFC',
  },
  author: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
  likeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 6,
    backgroundColor: '#334155',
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
