import React from 'react';
import { StyleSheet, Text, View, Image, ActivityIndicator, Button } from 'react-native';
import { useQuery } from '@apollo/client/react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { GET_IMAGE_DETAILS } from '../../graphql/queries';
import { LikeButton } from '../../components/LikeButton';

interface ImageDetails {
  id: string;
  imageUrl: string;
  title: string;
  author: string;
  likes: number;
  description: string;
}

interface GetImageDetailsData {
  image: ImageDetails | null;
}

type Props = NativeStackScreenProps<RootStackParamList, 'Details'>;

export function DetailsScreen({ route }: Props) {
  // Reading parameters passed via the navigation stack.
  // Android Analogy: This is equivalent to retrieving bundle arguments from Safe Args:
  // val imageId = args.imageId or reading intent.getStringExtra("imageId").
  const { imageId } = route.params;

  // useQuery execution with variables.
  // Apollo checks the cache. Because GET_IMAGES query fetched the image's id, imageUrl, title, 
  // author, and likes, those properties are ALREADY in the normalized cache.
  // However, the `description` field is missing from the cache. Apollo will therefore issue 
  // a local schema request to fetch the missing details, then merge the fresh field back.
  const { loading, error, data, refetch } = useQuery<GetImageDetailsData>(GET_IMAGE_DETAILS, {
    variables: { id: imageId },
  });

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#10B981" />
        <Text style={styles.loadingText}>Loading details...</Text>
      </View>
    );
  }

  if (error || !data?.image) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Failed to load image details</Text>
        <Text style={styles.errorSubText}>{error?.message || 'Image not found'}</Text>
        <View style={styles.retryButtonContainer}>
          <Button title="Retry" onPress={() => refetch()} color="#10B981" />
        </View>
      </View>
    );
  }

  const { image } = data;

  return (
    <View style={styles.container}>
      <Image source={{ uri: image.imageUrl }} style={styles.image} resizeMode="cover" />
      <View style={styles.contentContainer}>
        <Text style={styles.title}>{image.title}</Text>
        <Text style={styles.author}>by {image.author}</Text>
        <Text style={styles.description}>{image.description}</Text>
        
        <View style={styles.buttonWrapper}>
          <LikeButton imageId={image.id} likes={image.likes} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A', // Slate 900 dark background
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    padding: 20,
  },
  image: {
    width: '100%',
    height: 350, // Fixed premium height for details image banner
    backgroundColor: '#1E293B',
  },
  contentContainer: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F8FAFC',
    marginBottom: 4,
  },
  author: {
    fontSize: 14,
    color: '#10B981', // Highlight author in emerald green
    fontWeight: '600',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: '#94A3B8', // Slate 400 for highly readable paragraph text
    lineHeight: 24,
    marginBottom: 20,
  },
  buttonWrapper: {
    marginTop: 10,
  },
  loadingText: {
    marginTop: 12,
    color: '#94A3B8',
    fontSize: 14,
  },
  errorText: {
    color: '#EF4444',
    fontSize: 18,
    fontWeight: 'bold',
  },
  errorSubText: {
    color: '#64748B',
    fontSize: 14,
    marginTop: 4,
    textAlign: 'center',
  },
  retryButtonContainer: {
    marginTop: 16,
    width: 120,
  },
});
