
import React from 'react';
import RequireAuth from '../src/auth/RequireAuth';
import Shell from '../src/ui/Shell';
import Dashboard from '../src/screens/Dashboard';

export default function Page(){
  return (
    <RequireAuth>
      <Shell>
        <Dashboard />
      </Shell>
    </RequireAuth>
  );
}
