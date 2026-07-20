import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { LikeButton } from './LikeButton';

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
 * ImageCard Component - Grid Item
 * 
 * Notice that we've refactored the Like Button logic out of this card.
 * Instead of keeping duplicate state/dispatch hooks here, we delegate that work to
 * the `<LikeButton>` component. This cleans up our props and styles.
 */
export const ImageCard = React.memo(({ item }: ImageCardProps) => {
  const navigation = useNavigation<NavigationProp>();

  const handleCardPress = () => {
    navigation.navigate('Details', { imageId: item.id });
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
        <View style={styles.buttonWrapper}>
          <LikeButton imageId={item.id} likes={item.likes} />
        </View>
      </View>
    </TouchableOpacity>
  );
});

ImageCard.displayName = 'ImageCard';

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 6,
    backgroundColor: '#1E293B', // Modern slate dark card color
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
    aspectRatio: 1,
    backgroundColor: '#334155',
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
  buttonWrapper: {
    marginTop: 8,
  },
});
