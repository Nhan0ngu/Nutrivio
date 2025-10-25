import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '@/theme/colors';
import spacing from '@/theme/spacing';
import type { Dish } from '@/services/firestoreFoods';


type Props = { protein: number; carbs: number; fat: number };

export default function MacroBar({ protein, carbs, fat }: Props) {
  const total = Math.max(protein + carbs + fat, 1);
  const p = (protein / total) * 100;
  const c = (carbs / total) * 100;
  const f = (fat / total) * 100;

  return (
    <View>
      <View style={styles.bar}>
        <View style={[styles.segP, { flex: p }]} />
        <View style={[styles.segC, { flex: c }]} />
        <View style={[styles.segF, { flex: f }]} />
      </View>
      <View style={styles.legend}>
        <Text style={[styles.legendText, { color: colors.protein }]}>P {protein}g</Text>
        <Text style={[styles.legendText, { color: colors.carbs }]}>C {carbs}g</Text>
        <Text style={[styles.legendText, { color: colors.fat }]}>F {fat}g</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: 10,
    borderRadius: 6,
    overflow: 'hidden',
    backgroundColor: '#1C2431',
    flexDirection: 'row',
  },
  segP: { backgroundColor: colors.protein },
  segC: { backgroundColor: colors.carbs },
  segF: { backgroundColor: colors.fat },
  legend: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  legendText: { fontSize: 12, color: colors.text },
});
