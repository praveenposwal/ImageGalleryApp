import { gql } from '@apollo/client';

export const typeDefs = gql`
  type Image {
    id: ID!
    image: String!
    title: String!
    author: String!
    likes: Int!
    description: String!
  }

  type Query {
    hello: String!
    images: [Image!]!
  }
`;
