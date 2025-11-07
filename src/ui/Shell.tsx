
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter, usePathname } from 'expo-router';
import { useAuth } from '../auth/AuthContext';

export default function Shell({ children }:{children:React.ReactNode}){
  const router = useRouter();
  const pathname = usePathname();
  const { signOut } = useAuth();

  const nav = [
    { href: '/', label: 'Dashboard' },
    { href: '/users', label: 'Users' },
    { href: '/settings', label: 'Settings' }
  ];

  return (
    <View style={styles.root}>
      <View style={styles.sidebar}>
        <Text style={styles.brand}>RNW Admin</Text>
        {nav.map(n => (
          <Pressable key={n.href} onPress={() => router.push(n.href)} style={styles.navItem}>
            <Text style={[styles.navText, pathname === n.href && styles.navActive]}>{n.label}</Text>
          </Pressable>
        ))}
        <Pressable onPress={signOut} style={[styles.navItem, {marginTop: 24}]}>
          <Text style={styles.navText}>Sign out</Text>
        </Pressable>
      </View>
      <View style={styles.main}>
        {/* @ts-ignore */}
        <View className="container-fluid py-3">
          {children}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex:1, flexDirection:'row', backgroundColor:'#f6f7fb' },
  sidebar: { width:220, backgroundColor:'#111827', paddingTop:24, paddingHorizontal:16 },
  brand: { color:'#fff', fontSize:20, fontWeight:'700', marginBottom:16 },
  navItem: { paddingVertical:10 },
  navText: { color:'#E5E7EB', fontSize:14 },
  navActive: { color:'#fff', fontWeight:'700' },
  main: { flex:1 }
});
