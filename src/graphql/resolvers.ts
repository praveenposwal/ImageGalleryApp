import imagesData from '../data/images.json';

export const resolvers = {
  Query: {
    // Resolver for returning the full list of image entries
    images: () => imagesData,
    
    // Resolver for returning a single image by its unique ID
    image: (_parent: any, { id }: { id: string }) => {
      return imagesData.find(img => img.id === id) || null;
    },
  },
};
