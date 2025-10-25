import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import type { RouteProp } from '@react-navigation/native';
// Nếu có RootStackParamList thì import; không thì để any:
type RootStackParamList = any;

import colors from '@/theme/colors';
import spacing from '@/theme/spacing';
import Feather from 'react-native-vector-icons/Feather';
import { useFavorites } from '@/store/favorites';
import { getDishById } from '@/services/firestoreFoods';

type Props = {
  route: RouteProp<RootStackParamList, 'RecipeSteps'>;
  navigation: any;
};

export default function RecipeStepsScreen({ route, navigation }: Props) {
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
    return () => { alive = false; };
  }, [id]);

  if (loading) {
    return (
      <View style={styles.root}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  const liked = isFavorite(id);
  const steps: string[] =
    (dish?.steps && Array.isArray(dish.steps) ? dish.steps : [
      'Sơ chế nguyên liệu: rửa sạch, cắt lát.',
      'Xào ức gà với ít dầu ô liu đến chín.',
      'Thêm rau/đạm/tinh bột, nêm nếm và đảo đều 1–2 phút.',
    ]);

  return (
    <View style={styles.root}>
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => navigation.navigate('Favorites')} hitSlop={8}>
          <Feather name="heart" size={26} color={colors.text} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Goals')} hitSlop={8}>
          <Image source={require('@/assets/images/logo.png')} style={{ width: 36, height: 36 }} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Premium')} hitSlop={8}>
          <Image source={require('@/assets/images/crown.png')} style={{ width: 28, height: 28 }} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
        <View style={styles.card}>
          <View style={styles.thumbRow}>
            {dish?.image ? (
              <Image source={{ uri: dish.image }} style={styles.thumb} />
            ) : (
              <View style={[styles.thumb, styles.thumbPlaceholder]}>
                <Feather name="image" size={28} color="#fff" />
              </View>
            )}

            <Text style={styles.title} numberOfLines={2}>
              {dish?.name ?? 'Tên món ăn'}
            </Text>

            <TouchableOpacity onPress={() => toggle(id)} hitSlop={10} style={{ marginLeft: 'auto' }}>
              <Feather name="heart" size={24} color={liked ? '#E4573D' : colors.text} />
            </TouchableOpacity>
          </View>

          <View style={{ marginTop: spacing.md }}>
            {steps.map((s, idx) => (
              <Text key={idx} style={styles.stepLine}>
                {`${idx + 1}. ${s}`}
              </Text>
            ))}
          </View>

          <TouchableOpacity
            style={styles.fabBack}
            onPress={() => navigation.goBack()}
            accessibilityLabel="Quay lại chi tiết món">
            <Text style={styles.fabArrow}>{'<'}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity onPress={() => navigation.navigate('Goals')} hitSlop={12}>
          <Feather name="home" size={22} color="#fff" />
        </TouchableOpacity>
        <View style={styles.camFab}>
          <Feather name="camera" size={24} color="#fff" />
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')} hitSlop={12}>
          <Feather name="user" size={22} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const CARD_BG = '#BFE2DF';

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },

  card: { backgroundColor: CARD_BG, borderRadius: 24, padding: spacing.lg },
  thumbRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  thumb: { width: 110, height: 110, borderRadius: 16 },
  thumbPlaceholder: { backgroundColor: '#c9a87b', alignItems: 'center', justifyContent: 'center' },
  title: { flex: 1, fontSize: 24, fontWeight: '700', color: colors.text },

  stepLine: { fontSize: 16, lineHeight: 24, color: colors.text, marginBottom: 8 },

  fabBack: {
    position: 'absolute',
    left: spacing.lg,
    bottom: spacing.lg,
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: '#000',
    alignItems: 'center', justifyContent: 'center',
  },
  fabArrow: { color: '#fff', fontSize: 24, fontWeight: '700' },

  bottomBar: {
    height: 84,
    backgroundColor: '#e48c88',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
  },
  camFab: {
    width: 64, height: 64, borderRadius: 32, backgroundColor: '#b04d47',
    alignItems: 'center', justifyContent: 'center', marginTop: -28,
  },
});
