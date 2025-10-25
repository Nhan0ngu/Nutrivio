// src/screens/FeedsScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function FeedsScreen(): JSX.Element {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Feeds</Text>
      <Text style={styles.text}>
        Đây là trang Feeds tổng hợp các bài viết hoặc món ăn.  
        Bạn có thể thay thế nội dung này bằng component FeedGrid hoặc FeedList sau.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAF7EA', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  text: { fontSize: 16, lineHeight: 22 },
});
