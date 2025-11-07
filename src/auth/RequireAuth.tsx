
import React, { ReactNode } from 'react';
import { Redirect } from 'expo-router';
import { useAuth } from './AuthContext';

export default function RequireAuth({ children }:{children:ReactNode}){
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Redirect href="/login" />;
  return <>{children}</>;
}
