
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function KPI({ title, value, delta }:{title:string; value:string; delta?:string}){
  return (
    // @ts-ignore
    <View className="card shadow-sm" style={styles.card}>
      {/* @ts-ignore */}
      <View className="card-body">
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.value}>{value}</Text>
        {delta ? <Text style={styles.delta}>{delta}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { minHeight: 110 },
  title: { fontSize: 12, color: '#6B7280' },
  value: { fontSize: 24, fontWeight: '700', marginTop: 4 },
  delta: { fontSize: 12, color: '#10B981', marginTop: 2 }
});
