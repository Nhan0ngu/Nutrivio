import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  Pressable,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import type { Dish } from '../services/firestoreFoods';
import { getFoodsByGroup } from '../services/firestoreFoods';

type Props = {
  group: 'loss' | 'gain' | 'balance' | 'vegan';
  onPressItem?: (dish: Dish) => void;
  title?: string;
};

export default function FeedList({ group, title, onPressItem }: Props) {
  const [data, setData] = useState<Dish[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    setLoading(true);
    const res = await getFoodsByGroup(group);
    setData(res);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, [group]);

  const onRefresh = async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  };

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator />
        <Text style={{ marginTop: 8 }}>Đang tải món ăn…</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={data}
      keyExtractor={(it) => it.id}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      ListHeaderComponent={
        title ? (
          <Text style={{ fontSize: 22, fontWeight: '700', padding: 16 }}>{title}</Text>
        ) : null
      }
      renderItem={({ item }) => (
        <Pressable
          onPress={() => onPressItem?.(item)}
          style={{
            flexDirection: 'row',
            padding: 16,
            marginHorizontal: 12,
            marginBottom: 12,
            backgroundColor: '#fff',
            borderRadius: 16,
            elevation: 2,
          }}>
          <Image
            source={{ uri: item.image || 'https://picsum.photos/seed/nutrivio/200/150' }}
            style={{ width: 96, height: 72, borderRadius: 10, marginRight: 12 }}
          />
          <View style={{ flex: 1 }}>
            <Text style={{ fontWeight: '700', fontSize: 16 }} numberOfLines={2}>
              {item.name}
            </Text>
            <Text style={{ color: '#666', marginTop: 6 }} numberOfLines={1}>
              {item.desc || ''}
            </Text>
            <Text style={{ marginTop: 6 }}>
              {Math.round(item.calories ?? 0)} kcal • P {item.protein ?? 0}g • C{' '}
              {item.carbs ?? 0}g • F {item.fat ?? 0}g
            </Text>
          </View>
        </Pressable>
      )}
    />
  );
}
