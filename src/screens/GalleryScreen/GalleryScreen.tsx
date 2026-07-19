import React, { useEffect } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';
import { useQuery } from '@apollo/client/react';
import { GET_IMAGES } from '../../graphql/queries';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { toggleLike } from '../../redux/slices/likesSlice';

interface ImageEntry {
  id: string;
  imageUrl: string;
  title: string;
  author: string;
  likes: number;
}

interface GetImagesData {
  images: ImageEntry[];
}

export function GalleryScreen() {
  // useQuery is a declarative Hook.
  // Conceptually, it is equivalent to exposing a LiveData/StateFlow from an Android ViewModel
  // and observing it in the Fragment/Activity, but here Apollo manages the lifecycle,
  // network status, errors, and caching automatically under the hood.
  // We type the hook with <GetImagesData> to ensure type safety, much like a Retrofit API call return type.
  const { loading, error, data } = useQuery<GetImagesData>(GET_IMAGES);

  // Hook for dispatching Redux actions (Android analogy: ViewModel method calls / StateFlow triggers)
  const dispatch = useAppDispatch();
  // Hook for observing slice of state (Android analogy: LiveData.observe() or StateFlow.collectAsState())
  const likedImageIds = useAppSelector(state => state.likes.likedImageIds);

  // Log the returned data on successful mount or whenever data changes
  useEffect(() => {
    if (data) {
      console.log('Successfully fetched images in GalleryScreen:', JSON.stringify(data, null, 2));
    }
  }, [data]);

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Loading...</Text>
      </View>
    );
  }

  if (error) {
    console.error('GraphQL Query Error in GalleryScreen:', error);
    return (
      <View style={styles.container}>
        <Text style={[styles.text, styles.errorText]}>Error: {error.message}</Text>
      </View>
    );
  }

  const imagesCount = data?.images?.length || 0;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Gallery Screen</Text>
      <Text style={styles.subtext}>Fetched {imagesCount} images successfully!</Text>

      {/* Redux State Verification Container */}
      <View style={styles.testContainer}>
        <Text style={styles.testTitle}>Redux UI State Test (Likes)</Text>
        <Text style={styles.testText}>Total Liked Images: {likedImageIds.length}</Text>
        <Text style={styles.testSubText}>
          Liked IDs: {likedImageIds.join(', ') || 'None'}
        </Text>
        <Button
          title={likedImageIds.includes('1') ? "Unlike Image '1'" : "Like Image '1'"}
          onPress={() => dispatch(toggleLike('1'))}
          color="#10B981"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#121212', // Sleek dark mode background
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  subtext: {
    fontSize: 16,
    color: '#10B981', // Clean emerald green color for success state
    marginBottom: 20,
  },
  errorText: {
    color: '#EF4444', // Red for errors
  },
  testContainer: {
    marginTop: 20,
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#1F2937', // Dark gray box for verification UI
    alignItems: 'center',
    width: '80%',
  },
  testTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F3F4F6',
    marginBottom: 8,
  },
  testText: {
    fontSize: 14,
    color: '#9CA3AF',
    marginBottom: 4,
  },
  testSubText: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 12,
  },
});
