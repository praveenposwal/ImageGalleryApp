import { ApolloClient, InMemoryCache } from '@apollo/client';
import { SchemaLink } from '@apollo/client/link/schema';
import { schema } from './schema';

/**
 * Apollo Client Configuration
 * 
 * SchemaLink vs HttpLink:
 * In a typical production setup, Apollo Client connects to a remote server using HttpLink.
 * HttpLink formats the query, fires an HTTP POST request to the server, and parses the JSON response.
 * (This is similar to how Retrofit behaves in Android, sending requests over HTTP to an API endpoint).
 * 
 * SchemaLink, on the other hand, allows us to run GraphQL entirely in-memory, directly executing
 * queries and mutations against a local executable schema. The resolvers run locally inside the
 * React Native JS runtime. No network requests are made.
 * 
 * Why use SchemaLink here?
 * 1. Risk-free prototyping: We can work with real GraphQL operations without needing a running server.
 * 2. Perfect decoupling: Our UI components and Apollo hooks do not care whether the link is HttpLink or
 *    SchemaLink. When we eventually deploy a real backend, we only need to swap SchemaLink for HttpLink in
 *    this file, changing a single line of client configuration. The rest of the app remains untouched.
 */
export const client = new ApolloClient({
  cache: new InMemoryCache(),
  link: new SchemaLink({ schema }),
});
