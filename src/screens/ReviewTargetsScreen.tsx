// src/screens/ReviewTargetsScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Pressable, ActivityIndicator, Alert } from 'react-native';
import { useAuth } from '@/store/auth';
import { Goal, PersonalInfo, Targets } from '@/utils/nutrition';

const UI = {
  bg: '#FAF7EA',
  text: '#2B2B2B',
  sub: '#8A8A8A',
  border: '#1E1E1E',
  btn: '#26354F',
};

type Props = {
  navigation: any;
  route: { params?: { goal: Goal; info: PersonalInfo; targets: Targets } };
};

export default function ReviewTargetsScreen({ navigation, route }: Props) {
  const { upsertUserProfile } = useAuth();
  const { goal, info, targets } = route.params!;
  const [busy, setBusy] = useState(false);

  const onSave = async () => {
    try {
      setBusy(true);
      await upsertUserProfile({
        goal,
        targets,
        // có thể lưu thêm info thô nếu muốn tái tính sau:
        // @ts-ignore
        personalInfo: info,
      });
      Alert.alert('Thành công', 'Đã lưu mục tiêu dinh dưỡng.');
      navigation.reset({ index: 0, routes: [{ name: 'Main' }] });
    } catch (e: any) {
      Alert.alert('Có lỗi', e?.message ?? 'Không lưu được mục tiêu');
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.h1}>Mục tiêu dinh dưỡng</Text>
        <Text style={styles.sub}>Mục tiêu: <Text style={styles.bold}>{goal.toUpperCase()}</Text></Text>

        <View style={styles.card}>
          <Row label="Calories" value={`${targets.calories} kcal`} />
          <Row label="Carbs"    value={`${targets.carbsG} g`} />
          <Row label="Protein"  value={`${targets.proteinG} g`} />
          <Row label="Fat"      value={`${targets.fatG} g`} />
        </View>

        <Text style={[styles.sub, { marginTop: 10 }]}>
          * Những con số trên được tính từ tuổi/giới tính/chiều cao/cân nặng & mức vận động của bạn.
        </Text>

        <Pressable onPress={onSave} style={styles.primaryBtn} disabled={busy}>
          {busy ? <ActivityIndicator color="#fff" /> : <Text style={styles.primaryText}>LƯU & VÀO TRANG CHÍNH</Text>}
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: UI.bg },
  container: { padding: 20 },
  h1: { fontSize: 22, fontWeight: '800', color: UI.text, marginBottom: 12 },
  sub: { color: UI.sub },
  bold: { fontWeight: '700', color: UI.text },
  card: {
    backgroundColor: '#fff', borderRadius: 14, borderWidth: 1.2, borderColor: UI.border, marginTop: 12, padding: 14,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
  rowLabel: { color: UI.text, fontWeight: '600' },
  rowValue: { color: UI.text },
  primaryBtn: {
    marginTop: 24, backgroundColor: UI.btn, paddingVertical: 14, borderRadius: 26, alignItems: 'center', elevation: 2,
  },
  primaryText: { color: '#fff', fontSize: 16, fontWeight: '700', letterSpacing: 1.1 },
});
