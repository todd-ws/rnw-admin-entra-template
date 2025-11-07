
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import * as AuthSession from 'expo-auth-session';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import { getDiscovery, makeConfig, TokenSet } from './entra';

type AuthContextType = {
  isAuthenticated: boolean;
  token?: string | null;
  profile?: any;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  signIn: async () => {},
  signOut: async () => {}
});

export function AuthProvider({ children }:{children:React.ReactNode}){
  const [token, setToken] = useState<string | null>(null);
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    (async () => {
      const saved = await SecureStore.getItemAsync('tokenSet');
      if (saved) {
        const ts: TokenSet = JSON.parse(saved);
        setToken(ts.access_token || null);
      }
    })();
  }, []);

  const signIn = async () => {
    const cfg = makeConfig();
    const discovery = await getDiscovery(cfg);
    const redirectUri = AuthSession.makeRedirectUri({ scheme: cfg.scheme, preferLocalhost: true, isTripleSlashed: true });
    const request = new AuthSession.AuthRequest({
      clientId: cfg.clientId,
      redirectUri,
      responseType: 'code',
      usePKCE: true,
      scopes: cfg.scopes,
      extraParams: cfg.extraParams
    });
    const result = await request.promptAsync(discovery, { useProxy: Platform.OS !== 'web' ? true : false });
    if (result.type !== 'success' || !result.params.code) return;

    const tokenRes = await fetch(cfg.tokenEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code: result.params.code,
        client_id: cfg.clientId,
        redirect_uri: redirectUri,
        code_verifier: request.codeVerifier || ''
      }).toString()
    });
    const tokenSet: TokenSet = await tokenRes.json();
    setToken(tokenSet.access_token || null);
    await SecureStore.setItemAsync('tokenSet', JSON.stringify(tokenSet));

    // Optional: load userinfo if available
    if (cfg.userInfoEndpoint) {
      try {
        const resp = await fetch(cfg.userInfoEndpoint, { headers: { Authorization: `Bearer ${tokenSet.access_token}` }});
        const p = await resp.json();
        setProfile(p);
      } catch {}
    }
  };

  const signOut = async () => {
    await SecureStore.deleteItemAsync('tokenSet');
    setToken(null);
    setProfile(null);
  };

  const value = useMemo(() => ({
    isAuthenticated: !!token,
    token, profile, signIn, signOut
  }), [token, profile]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
