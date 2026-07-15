import imagesData from '../data/images.json';

export const resolvers = {
  Query: {
    hello: () => 'Hello from GraphQL!',
    images: () => imagesData,
  },
};
