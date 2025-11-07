
import * as SecureStore from 'expo-secure-store';

export async function getToken(){
  const saved = await SecureStore.getItemAsync('tokenSet');
  if (!saved) return null;
  try {
    const ts = JSON.parse(saved);
    return ts.access_token as string;
  } catch { return null; }
}
