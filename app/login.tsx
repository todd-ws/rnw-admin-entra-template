
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useAuth } from '../src/auth/AuthContext';

export default function LoginPage(){
  const { signIn } = useAuth();
  return (
    <View style={styles.root}>
      {/* @ts-ignore */}
      <div className="card shadow-sm" style={{minWidth: 340}}>
        {/* @ts-ignore */}<div className="card-body">
          <Text style={styles.brand}>RNW Admin</Text>
          <Text style={{marginBottom: 16}}>Sign in with Entra External ID</Text>
          {/* @ts-ignore */}
          <button className="btn btn-primary w-100" onClick={signIn}>Sign in</button>
        </div>
      </div>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex:1, alignItems:'center', justifyContent:'center' },
  brand: { fontSize: 20, fontWeight: '700', marginBottom: 8 }
});
