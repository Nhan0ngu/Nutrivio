// src/screens/feeds/FeedWithToggle.tsx
import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import colors from '@/theme/colors';
import FeedList from '@/components/FeedList';
import FeedGrid from '@/components/FeedGrid';

type Props = { title: string; group: 'loss' | 'gain' | 'balance' | 'vegan' };

export default function FeedWithToggle({ title, group }: Props) {
  const [mode, setMode] = useState<'list'|'grid'>('list');

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={s.topRow}>
        <Text style={s.title}>{title}</Text>
        <Pressable onPress={() => setMode(m => (m === 'list' ? 'grid' : 'list'))} hitSlop={10}>
          <Feather name={mode === 'list' ? 'grid' : 'list'} size={22} color={colors.text} />
        </Pressable>
      </View>

      {mode === 'list' ? (
        <FeedList group={group} title={title} />
      ) : (
        <FeedGrid group={group} title={title} />
      )}
    </View>
  );
}

const s = StyleSheet.create({
  topRow: {
    height: 56, paddingHorizontal: 16, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'space-between',
  },
  title: { fontSize: 18, fontWeight: '800', color: colors.text },
});
