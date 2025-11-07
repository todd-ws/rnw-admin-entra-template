
import React from 'react';
import { Platform, Text } from 'react-native';

export default function Chart(){
  if (Platform.OS === 'web') {
    const WebChart = require('./WebChart').default;
    return <WebChart />;
  }
  return <Text>Charts render on web by default in this template.</Text>;
}
