
import React from 'react';
import { Stack } from 'expo-router';
import { AuthProvider } from '../src/auth/AuthContext';
import { ApolloProvider } from '@apollo/client';
import { client } from '../src/data/graphql';

export default function RootLayout(){
  return (
    <AuthProvider>
      <ApolloProvider client={client}>
        <Stack screenOptions={{ headerShown: false }} />
      </ApolloProvider>
    </AuthProvider>
  );
}
