// src/components/FeedGrid.tsx
import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  Image,
  Pressable,
  Dimensions,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { FeedsStackParamList } from '@/navigation/types';
import colors from '@/theme/colors';
import { useFavorites } from '@/store/favorites';
import { getFoodsByGroup, type Dish as FireDish } from '@/services/firestoreFoods';

type Nav = NativeStackNavigationProp<FeedsStackParamList>;
type Dish = FireDish;

type Props = {
  title: string;
  group: 'loss' | 'gain' | 'balance' | 'vegan';
  data?: Dish[];
};

const { width } = Dimensions.get('window');
const GAP = 16;
const CARD_W = (width - GAP * 3) / 2;
const BAR_HEIGHT = 84;

export default function FeedGrid({ title, group, data }: Props) {
  const navigation = useNavigation<Nav>();
  const insets = useSafeAreaInsets();

  const [query, setQuery] = useState('');
  const [list, setList] = useState<Dish[]>(data ?? []);
  const [loading, setLoading] = useState(!data);

  const { toggle, isFavorite } = useFavorites();

  useEffect(() => {
    let mounted = true;
    if (data) {
      setList(data);
      setLoading(false);
      return;
    }
    (async () => {
      setLoading(true);
      const res = await getFoodsByGroup(group);
      if (mounted) {
        setList(res);
        setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [group, data]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter((d) => {
      const nameHit = (d.name ?? '').toLowerCase().includes(q);
      const calHit = String(Math.round(d.calories ?? 0)).includes(q);
      return nameHit || calHit;
    });
  }, [query, list]);

  if (loading) {
    return (
      <SafeAreaView style={[s.container, { alignItems: 'center', justifyContent: 'center' }]}>
        <ActivityIndicator />
        <Text style={{ marginTop: 8 }}>Đang tải dữ liệu…</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.container}>
      <View style={s.header}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={s.headerBtn}>
          <Feather name="chevron-left" size={24} color={colors.text} />
        </Pressable>

        <Text style={s.headerTitle} numberOfLines={1}>{title}</Text>

        <View style={s.headerBtn} />
      </View>

      <View style={s.searchWrap}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Tìm theo tên hoặc kcal…"
          placeholderTextColor="#9E9E9E"
          style={s.searchInput}
          returnKeyType="search"
        />
        <View style={s.searchIconWrap}>
          <Feather name="search" size={18} color="#777" />
        </View>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ gap: GAP }}
        contentContainerStyle={{
          paddingHorizontal: GAP,
          gap: GAP,
          paddingBottom: BAR_HEIGHT + insets.bottom + 24,
        }}
        renderItem={({ item }) => {
          const liked = isFavorite(item.id);
          return (
            <Pressable
              style={s.card}
              onPress={() => navigation.navigate('DishDetail', { id: item.id })}
            >
              <View style={s.cardHeader}>
                <Text numberOfLines={1} style={s.cardTitle}>
                  {item.name}
                </Text>
                <Pressable onPress={() => toggle(item.id)} hitSlop={8}>
                  <AntDesign
                    name={liked ? 'heart' : 'hearto'}
                    size={18}
                    color={liked ? '#E74C3C' : colors.text}
                  />
                </Pressable>
              </View>

              <Image
                source={{ uri: item.image || 'https://picsum.photos/seed/nutrivio/300/300' }}
                style={s.cardImage}
              />

              <Text style={s.cardKcal}>{Math.round(item.calories ?? 0)} kcal</Text>
            </Pressable>
          );
        }}
      />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },

  header: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 8,
  },
  headerBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 20, fontWeight: '800', color: colors.text, flex: 1, textAlign: 'center' },

  searchWrap: { marginHorizontal: 16, marginTop: 4, marginBottom: 12 },
  searchInput: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 14,
    height: 44,
    paddingLeft: 14,
    paddingRight: 38,
    color: colors.text,
    fontSize: 16,
  },
  searchIconWrap: { position: 'absolute', right: 12, top: 13 },

  card: { width: CARD_W, backgroundColor: '#C5E6E3', borderRadius: 22, padding: 12 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { fontSize: 16, fontWeight: '700', maxWidth: CARD_W - 48, color: colors.text },
  cardImage: { width: CARD_W - 24, height: CARD_W - 24, borderRadius: 16, marginTop: 8 },
  cardKcal: { marginTop: 8, fontSize: 14, fontWeight: '600', color: colors.text },
});
