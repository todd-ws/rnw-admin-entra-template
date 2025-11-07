
export type AuthType = 'aad' | 'b2c';

export type EntraConfig = {
  type: AuthType;
  tenantId: string;           // e.g., contoso.onmicrosoft.com OR GUID
  clientId: string;           // app registration client id
  policy?: string;            // for B2C (e.g., B2C_1_signupsignin)
  scheme: string;             // app scheme (must match app.json -> expo.scheme)
  scopes: string[];           // e.g., ['openid','profile','offline_access','api://<clientId>/user_impersonation']
  extraParams?: Record<string,string>;
  authorityHost?: string;     // override host if needed
};

export type TokenSet = {
  access_token?: string;
  id_token?: string;
  refresh_token?: string;
  expires_in?: number;
  token_type?: string;
};

// Load from .env-like runtime (hardcoded defaults + runtime override via process.env is limited in RN)
// Edit these values in src/config/entra.example.ts and copy to entra.ts or implement a secrets loader.
export const makeConfig = (): EntraConfig & {
  authorizationEndpoint: string;
  tokenEndpoint: string;
  userInfoEndpoint?: string;
  issuer?: string;
} => {
  const cfg: EntraConfig = {
    type: (process.env.AUTH_TYPE as AuthType) || 'b2c',
    tenantId: process.env.TENANT_ID || 'your-tenant.onmicrosoft.com',
    clientId: process.env.CLIENT_ID || '00000000-0000-0000-0000-000000000000',
    policy: process.env.B2C_POLICY || 'B2C_1_signupsignin',
    scheme: process.env.APP_SCHEME || 'rnwadmin',
    scopes: (process.env.SCOPES?.split(',') || ['openid','profile','offline_access'])
  };

  const host = cfg.authorityHost || (cfg.type === 'b2c' ? `${cfg.tenantId}.b2clogin.com` : 'login.microsoftonline.com');
  if (cfg.type === 'b2c') {
    return {
      ...cfg,
      authorizationEndpoint: `https://${host}/${cfg.tenantId}/${cfg.policy}/oauth2/v2.0/authorize`,
      tokenEndpoint: `https://${host}/${cfg.tenantId}/${cfg.policy}/oauth2/v2.0/token`,
      userInfoEndpoint: undefined,
      issuer: `https://${host}/${cfg.tenantId}/v2.0/`
    };
  } else {
    return {
      ...cfg,
      authorizationEndpoint: `https://${host}/${cfg.tenantId}/oauth2/v2.0/authorize`,
      tokenEndpoint: `https://${host}/${cfg.tenantId}/oauth2/v2.0/token`,
      userInfoEndpoint: `https://${host}/${cfg.tenantId}/openid/userinfo`,
      issuer: `https://${host}/${cfg.tenantId}/v2.0/`
    };
  }
};

export const getDiscovery = async (cfg = makeConfig()) => {
  const url = cfg.type === 'b2c'
    ? `${cfg.authorizationEndpoint.replace('/authorize','')}/.well-known/openid-configuration`
    : `${cfg.authorizationEndpoint.replace('/authorize','')}/.well-known/openid-configuration`;
  const res = await fetch(url);
  return await res.json();
};
