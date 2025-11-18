import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';

export default function MyCertificatesScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      <View style={styles.container}>
        <Text style={styles.text}>
          My Certificates - Coming Soon
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  text: { fontSize: 16, color: '#6b7280' },
});