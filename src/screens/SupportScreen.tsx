// src/screens/SupportScreen.tsx
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity, Image, Alert, Linking, Platform, ScrollView,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import colors from '@/theme/colors';
import spacing from '@/theme/spacing';

const ADMIN_EMAIL = 'nutrivio8386@gmail.com'; 

type Props = { navigation: any };

export default function SupportScreen({ navigation }: Props) {
  const [subject, setSubject] = useState(''); 
  const [body, setBody] = useState('');     

  const sendEmail = async () => {
    if (!subject.trim() || !body.trim()) {
      Alert.alert('Thiếu thông tin', 'Vui lòng nhập tiêu đề và nội dung.');
      return;
    }
    const url = `mailto:${ADMIN_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; // NEW: mailto
    try {
      const can = await Linking.canOpenURL(url);
      if (can) {
        await Linking.openURL(url);
      } else {
        Alert.alert(
          'Không thể mở ứng dụng email',
          `Bạn vui lòng gửi tới ${ADMIN_EMAIL}\n\nTiêu đề: ${subject}\n\n${body}`
        );
      }
    } catch {
      Alert.alert('Lỗi', 'Không gửi được email. Vui lòng thử lại sau.');
    }
  };

  return (
    <View style={s.root}>
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <Feather name="chevron-left" size={28} color={colors.text} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Goals')} hitSlop={8}>
          <Image source={require('@/assets/images/logo.png')} style={{ width: 36, height: 36 }} />
        </TouchableOpacity>

        <View style={s.headerRight}>
          <Image source={require('@/assets/images/crown.png')} style={{ width: 24, height: 24 }} />
          <Feather name="menu" size={26} color={colors.text} />
        </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.xl }}>
        <Text style={s.title}>Hỗ Trợ / Báo cáo</Text>

        <View style={s.card}>
          <View style={s.toRow}>
            <View style={s.avatar}>
              <Feather name="user" size={26} color="#fff" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.toTitle}>To: Admin Nutrivio</Text>
              <Text style={s.toEmail}>{ADMIN_EMAIL}</Text>
            </View>
          </View>

          <Text style={s.label}>Tiêu đề:</Text>
          <TextInput
            value={subject}
            onChangeText={setSubject}
            style={s.input}
            placeholder="Nhập tiêu đề…"
            placeholderTextColor="#8e8e8e"
          />

          <TextInput
            value={body}
            onChangeText={setBody}
            style={s.textarea}
            placeholder="Mô tả vấn đề / góp ý…"
            placeholderTextColor="#8e8e8e"
            multiline
            textAlignVertical="top"
          />

          <View style={{ alignItems: 'flex-end' }}>
            <TouchableOpacity style={s.sendBtn} onPress={sendEmail}>
              <Text style={s.sendTxt}>Gửi</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ marginTop: spacing.lg }}>
          <Text style={s.note}>
            *Mọi vấn đề sẽ được giải quyết xin hãy liên hệ Admin Nutrivio qua hộp thư:
          </Text>
          <View style={s.mailRow}>
            <Feather name="mail" size={22} color={colors.text} />
            <Text style={s.mailTxt}>  {ADMIN_EMAIL}</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const PINK_BG = '#F6DADB'; 
const PINK_BTN = '#E48C88';
const AVATAR_BG = '#C07776';

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  title: { textAlign: 'center', fontSize: 28, fontWeight: '800', color: colors.text, marginBottom: spacing.md },

  card: {
    padding: spacing.lg,
    backgroundColor: PINK_BG,
    borderRadius: 12,
  },
  toRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: AVATAR_BG, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  toTitle: { fontWeight: '700', fontSize: 16, color: colors.text },
  toEmail: { color: colors.text, opacity: 0.85 },

  label: { marginTop: 4, marginBottom: 6, color: colors.text, fontWeight: '600' },
  input: {
    height: 44, borderRadius: 10, backgroundColor: '#fff',
    paddingHorizontal: 12, marginBottom: spacing.md, borderWidth: 1, borderColor: '#E5E5E5',
  },
  textarea: {
    minHeight: 200, borderRadius: 10, backgroundColor: '#fff',
    padding: 12, borderWidth: 1, borderColor: '#E5E5E5', marginBottom: spacing.md,
  },
  sendBtn: { backgroundColor: PINK_BTN, paddingHorizontal: 24, height: 42, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  sendTxt: { color: '#fff', fontWeight: '800', fontSize: 16 },

  note: { color: colors.text, opacity: 0.9, lineHeight: 22 },
  mailRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  mailTxt: { color: colors.text, fontSize: 16, fontWeight: '600' },
});
