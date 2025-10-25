import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import colors from '@/theme/colors';
import spacing from '@/theme/spacing';
import Feather from 'react-native-vector-icons/Feather';

export default function ProfileAddScreen({ navigation }: any) {
  return (
    <View style={s.root}>
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <Feather name="chevron-left" size={28} color={colors.text} />
        </TouchableOpacity>
        <Text style={s.title}>Thêm mới</Text>
        <View style={{ width: 28 }} />
      </View>

      <View style={s.body}>
        <Text style={s.h1}>Trang X - Thêm bài/đăng món</Text>
        <Text style={s.sub}>TODO: form thêm món, ảnh, mô tả…</Text>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: { fontSize: 18, fontWeight: '700', color: colors.text },
  body: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  h1: { fontSize: 20, fontWeight: '700', color: colors.text, marginBottom: 8 },
  sub: { opacity: 0.6, color: colors.text },
});
