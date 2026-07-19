import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useQuery } from '@apollo/client/react';
import { GET_IMAGES } from '../../graphql/queries';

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
  },
  errorText: {
    color: '#EF4444', // Red for errors
  },
});
