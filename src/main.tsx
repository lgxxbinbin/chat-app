import { ApolloProvider } from '@apollo/client';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { apolloClient } from './graphql/apollo';
import CustomRoutes from './routes';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ApolloProvider client={apolloClient}>
      <CustomRoutes />
    </ApolloProvider>
  </StrictMode>
);
