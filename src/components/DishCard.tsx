import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import colors from '@/theme/colors';
import spacing from '@/theme/spacing';
import MacroBar from './MacroBar';
import type { Dish } from '@/services/firestoreFoods';


type Props = { dish: Dish; onPress?: () => void };

export default function DishCard({ dish, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <Image source={{ uri: dish.image }} style={styles.img} />
      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={1}>{dish.name}</Text>
        <Text style={styles.kcal}>{dish.calories} kcal</Text>
<MacroBar 
  protein={dish.protein ?? 0} 
  carbs={dish.carbs ?? 0} 
  fat={dish.fat ?? 0} 
/>

      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: spacing.lg,
  },
  img: { width: '100%', height: 160 },
  body: { padding: spacing.md },
  name: { color: colors.text, fontSize: 18, fontWeight: '600', marginBottom: 4 },
  kcal: { color: colors.subtext, marginBottom: spacing.sm },
});
