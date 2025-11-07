
import React from 'react';
import RequireAuth from '../src/auth/RequireAuth';
import Shell from '../src/ui/Shell';
import { gql, useQuery } from '@apollo/client';

const Q = gql`
  query Sample {
    countries { code name emoji }
  }
`;

export default function GraphQLDemo(){
  const { data, loading, error } = useQuery(Q);
  return (
    <RequireAuth>
      <Shell>
        {/* @ts-ignore */}
        <div className="card shadow-sm">
          {/* @ts-ignore */}<div className="card-header"><h6 className="m-0">GraphQL Demo</h6></div>
          {/* @ts-ignore */}<div className="card-body">
            {loading && <div>Loading...</div>}
            {error && <div className="text-danger">{error.message}</div>}
            {!loading && !error && (
              <ul>
                {data.countries.slice(0,5).map((c:any)=>(<li key={c.code}>{c.emoji} {c.name}</li>))}
              </ul>
            )}
          </div>
        </div>
      </Shell>
    </RequireAuth>
  );
}
