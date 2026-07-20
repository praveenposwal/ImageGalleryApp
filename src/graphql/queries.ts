import { gql } from '@apollo/client';

/**
 * GraphQL Query for fetching images list.
 * 
 * Concept: GET_IMAGES Query scoping
 * Unlike REST APIs where endpoints usually return a fixed JSON structure containing all fields
 * (e.g. Retrofit calling a GET /images endpoint returning description, metadata, etc., causing over-fetching),
 * GraphQL allows the client application to declare exactly which fields it needs for a specific screen.
 * 
 * Here, we exclude the `description` field because it is only needed for the image details screen.
 * This saves bandwidth and reduces the memory footprint on the device, fetching only the fields needed
 * to render the list layout.
 */
export const GET_IMAGES = gql`
  query GetImages {
    images {
      id
      imageUrl
      title
      author
      likes
    }
  }
`;

export const GET_IMAGE_DETAILS = gql`
  query GetImageDetails($id: ID!) {
    image(id: $id) {
      id
      imageUrl
      title
      author
      likes
      description
    }
  }
`;
