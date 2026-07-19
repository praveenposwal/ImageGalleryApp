import { gql } from '@apollo/client';

export const typeDefs = gql`
  type Image {
    id: ID!
    imageUrl: String!
    title: String!
    author: String!
    likes: Int!
    description: String!
  }

  type Query {
    images: [Image!]!
    image(id: ID!): Image
  }
`;
