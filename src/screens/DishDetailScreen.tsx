import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import type { RouteProp } from '@react-navigation/native';
// Nếu bạn có RootStackParamList thì giữ; không có thì đổi `any` cho nhanh:
type RootStackParamList = any;

import colors from '@/theme/colors';
import spacing from '@/theme/spacing';
import Feather from 'react-native-vector-icons/Feather';
import { useFavorites } from '@/store/favorites';
import { getDishById } from '@/services/firestoreFoods';
// Nếu có type Dish
// import type { Dish } from '@/types/dish';

type Props = {
  route: RouteProp<RootStackParamList, 'DishDetail'>;
  navigation: any;
};

export default function DishDetailScreen({ route, navigation }: Props) {
  const { id } = route.params as { id: string };
  const { isFavorite, toggle } = useFavorites();

  const [dish, setDish] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      const data = await getDishById(id);
      if (alive) {
        setDish(data);
        setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  if (!dish) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Không tìm thấy món ăn</Text>
      </View>
    );
  }

  const liked = isFavorite(id);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 120 }}>
      {dish.image ? (
        <Image source={{ uri: dish.image }} style={styles.img} />
      ) : (
        <View style={[styles.img, styles.imgPlaceholder]}>
          <Feather name="image" size={28} color="#fff" />
        </View>
      )}

      <View style={styles.body}>
        <View style={styles.row}>
          <Text style={styles.name} numberOfLines={2}>{dish.name}</Text>
          <TouchableOpacity onPress={() => toggle(id)} hitSlop={10}>
            <Feather name="heart" size={24} color={liked ? '#E4573D' : colors.text} />
          </TouchableOpacity>
        </View>

        {!!dish.calories && <Text style={styles.kcal}>{dish.calories} kcal</Text>}

        {/* Macro: hiển thị đơn giản dạng text để khỏi phụ thuộc MacroBar */}
        <View style={{ marginTop: spacing.sm }}>
          <Text style={styles.macro}>
            {`Protein: ${dish.protein ?? 0}g  •  Carbs: ${dish.carbs ?? 0}g  •  Fat: ${dish.fat ?? 0}g`}
          </Text>
        </View>

        {dish.ingredients && Array.isArray(dish.ingredients) && (
          <View style={{ marginTop: spacing.md }}>
            <Text style={styles.sectionTitle}>Thành phần</Text>
            {dish.ingredients.map((line: string, idx: number) => (
              <Text key={idx} style={styles.ingredient}>{line}</Text>
            ))}
          </View>
        )}
      </View>

      <TouchableOpacity
        style={[styles.fab, { left: spacing.lg }]}
        onPress={() => navigation.goBack()}
        accessibilityLabel="Quay lại danh sách"
      >
        <Text style={styles.fabArrow}>{'<'}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.fab, { right: spacing.lg }]}
        onPress={() => navigation.navigate('RecipeSteps', { id })}
        accessibilityLabel="Xem công thức nấu"
      >
        <Text style={styles.fabArrow}>{'>'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.bg },
  text: { color: colors.text },

  img: { width: '100%', height: 240, backgroundColor: '#ddd' },
  imgPlaceholder: { alignItems: 'center', justifyContent: 'center' },

  body: { padding: spacing.lg },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  name: { flex: 1, fontSize: 24, fontWeight: '700', color: colors.text },
  kcal: { fontSize: 16, color: colors.subtext, marginTop: 6, marginBottom: spacing.md },
  macro: { color: colors.text, fontSize: 14 },

  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 6, color: colors.text },
  ingredient: { fontSize: 15, color: colors.text, lineHeight: 22, marginBottom: 2 },

  fab: {
    position: 'absolute',
    bottom: spacing.lg,
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: '#000',
    alignItems: 'center', justifyContent: 'center',
  },
  fabArrow: { color: '#fff', fontSize: 22, fontWeight: '700' },
});
