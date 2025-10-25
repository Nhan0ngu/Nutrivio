// src/screens/PersonalInfoScreen.tsx
import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, SafeAreaView, ScrollView, Alert } from 'react-native';
import { Goal, Gender, Activity, PersonalInfo, planFromGoal } from '@/utils/nutrition';

const UI = {
  bg: '#FAF7EA',
  text: '#2B2B2B',
  border: '#1E1E1E',
  btn: '#26354F',
  placeholder: '#B7B7B7',
};

type Props = { navigation: any; route: { params?: { goal?: Goal } } };

export default function PersonalInfoScreen({ navigation, route }: Props) {
  const goal = route?.params?.goal ?? 'balance';

  const [gender, setGender] = useState<Gender>('male');
  const [age, setAge] = useState<string>('25');
  const [heightCm, setHeightCm] = useState<string>('170');
  const [weightKg, setWeightKg] = useState<string>('65');
  const [activity, setActivity] = useState<Activity>('moderate');

  const info: PersonalInfo = useMemo(
    () => ({
      gender,
      age: Number(age || 0),
      heightCm: Number(heightCm || 0),
      weightKg: Number(weightKg || 0),
      activity,
    }),
    [gender, age, heightCm, weightKg, activity]
  );

  const canNext = info.age > 0 && info.heightCm > 0 && info.weightKg > 0;

  const next = () => {
    if (!canNext) {
      Alert.alert('Thiếu thông tin', 'Hãy nhập đầy đủ tuổi, chiều cao, cân nặng.');
      return;
    }
    const targets = planFromGoal(goal, info);
    navigation.navigate('ReviewTargets', { goal, info, targets });
  };

  const Btn = ({ on, label, onPress }: { on: boolean; label: string; onPress: () => void }) => (
    <Pressable onPress={onPress} style={[styles.chip, on && styles.chipOn]}>
      <Text style={[styles.chipTxt, on && styles.chipTxtOn]}>{label}</Text>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.h1}>Thông tin cá nhân</Text>

        <Text style={styles.label}>Giới tính</Text>
        <View style={styles.row}>
          <Btn on={gender==='male'}   label="Nam"   onPress={()=>setGender('male')} />
          <Btn on={gender==='female'} label="Nữ"    onPress={()=>setGender('female')} />
        </View>

        <Text style={styles.label}>Tuổi</Text>
        <TextInput
          style={styles.input}
          keyboardType="number-pad"
          value={age}
          onChangeText={setAge}
          placeholder="VD: 25"
          placeholderTextColor={UI.placeholder}
        />

        <Text style={styles.label}>Chiều cao (cm)</Text>
        <TextInput
          style={styles.input}
          keyboardType="number-pad"
          value={heightCm}
          onChangeText={setHeightCm}
          placeholder="VD: 170"
          placeholderTextColor={UI.placeholder}
        />

        <Text style={styles.label}>Cân nặng (kg)</Text>
        <TextInput
          style={styles.input}
          keyboardType="number-pad"
          value={weightKg}
          onChangeText={setWeightKg}
          placeholder="VD: 65"
          placeholderTextColor={UI.placeholder}
        />

        <Text style={styles.label}>Mức độ vận động</Text>
        <View style={styles.wrap}>
          <Btn on={activity==='sedentary'} label="Ít vận động" onPress={()=>setActivity('sedentary')} />
          <Btn on={activity==='light'}     label="Nhẹ"         onPress={()=>setActivity('light')} />
          <Btn on={activity==='moderate'}  label="Vừa"         onPress={()=>setActivity('moderate')} />
          <Btn on={activity==='active'}    label="Nặng"        onPress={()=>setActivity('active')} />
        </View>

        <Pressable onPress={next} style={[styles.primaryBtn, !canNext && { opacity: 0.5 }]} disabled={!canNext}>
          <Text style={styles.primaryText}>TÍNH CHỈ SỐ</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const RADIUS = 20;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: UI.bg },
  container: { padding: 20 },
  h1: { fontSize: 22, fontWeight: '800', color: UI.text, marginBottom: 16 },
  label: { marginTop: 12, marginBottom: 8, color: UI.text, fontWeight: '600' },
  input: {
    backgroundColor: '#fff',
    borderColor: UI.border,
    borderWidth: 1.2,
    borderRadius: RADIUS,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: UI.text,
    fontSize: 16,
  },
  row: { flexDirection: 'row', gap: 10 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: {
    borderWidth: 1.2, borderColor: UI.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8,
    backgroundColor: '#fff',
  },
  chipOn: { backgroundColor: UI.btn, borderColor: UI.btn },
  chipTxt: { color: UI.text },
  chipTxtOn: { color: '#fff' },
  primaryBtn: {
    marginTop: 22, backgroundColor: UI.btn, paddingVertical: 14, borderRadius: 26, alignItems: 'center', elevation: 2,
  },
  primaryText: { color: '#fff', fontSize: 16, fontWeight: '700', letterSpacing: 1.1 },
});
