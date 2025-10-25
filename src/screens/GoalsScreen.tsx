import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { useAuth } from '@/store/auth';
import { Goal } from '@/utils/nutrition';

export default function GoalsScreen({ navigation }: any) {
  const [goal, setGoal] = useState<Goal>('balance');
  const { upsertUserProfile } = useAuth();

  const next = async () => {
    await upsertUserProfile({ goal });
    navigation.navigate('PersonalInfo', { goal });
  };

  const btn = (g: Goal, label: string) => (
    <Pressable onPress={() => setGoal(g)} style={{ padding: 14, borderWidth: 1, marginVertical: 6, backgroundColor: goal===g?'#ddd':'#fff' }}>
      <Text>{label}</Text>
    </Pressable>
  );

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: '700' }}>Mục tiêu của bạn?</Text>
      {btn('loss','Giảm cân')}
      {btn('gain','Tăng cân')}
      {btn('balance','Cân bằng')}
      {btn('vegan','Thuần chay')}
      <Pressable onPress={next} style={{ padding: 16, backgroundColor: '#26354F', marginTop: 20 }}>
        <Text style={{ color:'#fff', textAlign:'center' }}>Tiếp tục</Text>
      </Pressable>
    </View>
  );
}
