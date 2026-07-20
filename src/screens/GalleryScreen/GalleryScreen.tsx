import React, { useState, useCallback } from 'react';
import { 
  StyleSheet, 
  View, 
  FlatList, 
  ActivityIndicator, 
  Button, 
  Text,
  RefreshControl 
} from 'react-native';
import { useQuery } from '@apollo/client/react';
import { GET_IMAGES } from '../../graphql/queries';
import { ImageCard } from '../../components/ImageCard';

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
  // useQuery handles query lifecycle and caching. We get a `refetch` function that we can trigger
  // manually to update the query and fetch new data, notifying subscribers.
  const { loading, error, data, refetch } = useQuery<GetImagesData>(GET_IMAGES, {
    notifyOnNetworkStatusChange: true,
  });

  const [refreshing, setRefreshing] = useState(false);

  /**
   * onRefresh - Pull-to-refresh handler.
   * 
   * Android Analogy: SwipeRefreshLayout.setOnRefreshListener.
   * Instead of manually invoking an API callback, resetting adapter datasets, and calling 
   * notifyDataSetChanged(), we call Apollo's `refetch()`.
   * 
   * What does refetch do under the hood?
   * 1. Re-runs the GraphQL query against the client link (our SchemaLink resolvers).
   * 2. Overwrites or merges the returned values in Apollo's local cache.
   * 3. Because Apollo cache variables are reactive, it automatically broadcasts the changes 
   *    to the subscribed component (GalleryScreen), triggering a re-render of only the modified components.
   */
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await refetch();
    } catch (e) {
      console.error('Failed to refetch images:', e);
    } finally {
      setRefreshing(false);
    }
  }, [refetch]);

  // Loading state (only show full screen loading spinner on first load, not during pull-to-refresh)
  if (loading && !refreshing && !data) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#10B981" />
        <Text style={styles.loadingText}>Loading Gallery...</Text>
      </View>
    );
  }

  // Error state
  if (error && !data) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Failed to load images</Text>
        <Text style={styles.errorSubText}>{error.message}</Text>
        <View style={styles.retryButtonContainer}>
          <Button title="Retry" onPress={() => refetch()} color="#10B981" />
        </View>
      </View>
    );
  }

  const renderItem = ({ item }: { item: ImageEntry }) => {
    // Android Analogy: RecyclerView.Adapter.onBindViewHolder.
    // The ImageCard will bind and render this item.
    return <ImageCard item={item} />;
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={data?.images || []}
        renderItem={renderItem}
        /**
         * Why keyExtractor is required?
         * 
         * Android Analogy: Stable IDs / DiffUtil.ItemCallback.areItemsTheSame.
         * When updating or editing a list, React Native needs a way to track which items changed, 
         * shifted, or were deleted. Using the unique image ID as the key allows FlatList to perform 
         * efficient diffing and re-order components without destroying and re-creating items from scratch.
         */
        keyExtractor={item => item.id}
        // Configures a grid layout, matching GridLayoutManager(context, 2)
        numColumns={2}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl 
            refreshing={refreshing} 
            onRefresh={onRefresh} 
            tintColor="#10B981" // iOS color
            colors={['#10B981']} // Android color
            progressBackgroundColor="#1E293B"
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A', // Slate 900 - sleek dark mode background
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    padding: 20,
  },
  listContent: {
    padding: 6,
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
