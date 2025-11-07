
import React, { useEffect, useState } from 'react';
import RequireAuth from '../src/auth/RequireAuth';
import Shell from '../src/ui/Shell';
import { http } from '../src/data/http';

export default function UsersPage(){
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => {
    http.get('/users').then(r => setRows(r.data)).catch(()=>{});
  }, []);

  return (
    <RequireAuth>
      <Shell>
        {/* @ts-ignore */}
        <div className="card shadow-sm">
          {/* @ts-ignore */}<div className="card-header"><h6 className="m-0">Users</h6></div>
          {/* @ts-ignore */}<div className="card-body">
            {/* @ts-ignore */}
            <table className="table table-sm">
              <thead><tr><th>Name</th><th>Username</th><th>Email</th></tr></thead>
              <tbody>
                {rows.map((u:any) => (
                  <tr key={u.id}><td>{u.name}</td><td>{u.username}</td><td>{u.email}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Shell>
    </RequireAuth>
  );
}
