import { View, ActivityIndicator as RNActivityIndicator, StyleSheet } from 'react-native';
import React from 'react';

const ActivityIndicator = () => {
  return (
    <View style={styles.container}>
      <RNActivityIndicator size="large" color="#007AFF" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ActivityIndicator;
