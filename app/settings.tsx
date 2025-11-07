
import React from 'react';
import RequireAuth from '../src/auth/RequireAuth';
import Shell from '../src/ui/Shell';

export default function SettingsPage(){
  return (
    <RequireAuth>
      <Shell>
        {/* @ts-ignore */}
        <div className="card shadow-sm">
          {/* @ts-ignore */}<div className="card-header"><h6 className="m-0">Settings</h6></div>
          {/* @ts-ignore */}<div className="card-body">
            {/* @ts-ignore */}
            <form>
              <div className="mb-3">
                <label className="form-label">Site name</label>
                <input className="form-control" placeholder="Acme Admin" />
              </div>
              <div className="mb-3">
                <label className="form-label">API Base URL</label>
                <input className="form-control" placeholder="https://api.example.com" />
              </div>
              <button type="button" className="btn btn-primary btn-sm">Save</button>
            </form>
          </div>
        </div>
      </Shell>
    </RequireAuth>
  );
}
