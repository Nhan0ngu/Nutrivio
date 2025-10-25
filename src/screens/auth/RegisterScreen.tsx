// src/screens/auth/RegisterScreen.tsx
import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { useAuth } from '@/store/auth';

const UI = {
  bg: '#FAF7EA',
  text: '#2B2B2B',
  sub: '#8A8A8A',
  border: '#1E1E1E',
  btn: '#26354F',
  placeholder: '#B7B7B7',
};

export default function RegisterScreen({ navigation }: any) {
  const { signUp, upsertUserProfile } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [hide1, setHide1] = useState(true);
  const [hide2, setHide2] = useState(true);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const onRegister = async () => {
    setErr('');
    if (!email || !pw) {
      setErr('Vui lòng nhập Email và Mật khẩu');
      return;
    }
    if (pw.length < 6) {
      setErr('Mật khẩu phải từ 6 ký tự');
      return;
    }
    if (pw !== pw2) {
      setErr('Mật khẩu nhập lại chưa khớp');
      return;
    }

    setBusy(true);
    try {
      await signUp(email.trim(), pw);
      if (name.trim()) {
        await upsertUserProfile({ displayName: name.trim() });
      }
    } catch (e: any) {
      setErr(e?.message ?? 'Đăng ký thất bại');
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.logoWrap}>
          <View style={styles.logoCircle} />
          <Text style={styles.brand}>Tạo tài khoản</Text>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Tên hiển thị</Text>
          <TextInput
            placeholder="Ví dụ: Nutrivio"
            placeholderTextColor={UI.placeholder}
            style={styles.input}
            value={name}
            onChangeText={setName}
            returnKeyType="next"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            placeholder="you@example.com"
            placeholderTextColor={UI.placeholder}
            style={styles.input}
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            returnKeyType="next"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Mật khẩu</Text>
          <View style={styles.inputRow}>
            <TextInput
              placeholder="Ít nhất 6 ký tự"
              placeholderTextColor={UI.placeholder}
              style={[styles.input, { flex: 1, borderWidth: 0 }]}
              secureTextEntry={hide1}
              autoCapitalize="none"
              value={pw}
              onChangeText={setPw}
              returnKeyType="next"
            />
            <Pressable onPress={() => setHide1(!hide1)} style={styles.eyeBtn} hitSlop={10}>
              <Text style={styles.eyeTxt}>{hide1 ? '🙈' : '👁️'}</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Nhập lại mật khẩu</Text>
          <View style={styles.inputRow}>
            <TextInput
              placeholder="Nhập lại giống ở trên"
              placeholderTextColor={UI.placeholder}
              style={[styles.input, { flex: 1, borderWidth: 0 }]}
              secureTextEntry={hide2}
              autoCapitalize="none"
              value={pw2}
              onChangeText={setPw2}
              returnKeyType="done"
            />
            <Pressable onPress={() => setHide2(!hide2)} style={styles.eyeBtn} hitSlop={10}>
              <Text style={styles.eyeTxt}>{hide2 ? '🙈' : '👁️'}</Text>
            </Pressable>
          </View>
        </View>

        {!!err && <Text style={styles.error}>{err}</Text>}

        <Pressable style={styles.primaryBtn} onPress={onRegister} disabled={busy}>
          {busy ? <ActivityIndicator color="#fff" /> : <Text style={styles.primaryText}>ĐĂNG KÝ</Text>}
        </Pressable>

        <Pressable style={{ marginTop: 16, alignSelf: 'center' }} onPress={() => navigation.replace('Login')}>
          <Text style={{ color: UI.text }}>Đã có tài khoản? Đăng nhập</Text>
        </Pressable>

        <View style={{ height: 28 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const RADIUS = 28;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: UI.bg },
  container: { padding: 24 },
  logoWrap: { alignItems: 'center', marginTop: 20, marginBottom: 18 },
  logoCircle: { width: 84, height: 84, borderRadius: 42, backgroundColor: '#E9C88E' },
  brand: { marginTop: 12, fontSize: 28, fontWeight: '800', color: UI.text },
  field: { marginTop: 16 },
  label: { marginBottom: 8, color: UI.text, fontWeight: '600' },
  input: {
    backgroundColor: '#fff',
    borderColor: UI.border,
    borderWidth: 1.2,
    borderRadius: RADIUS,
    paddingHorizontal: 20,
    paddingVertical: 14,
    color: UI.text,
    fontSize: 16,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderColor: UI.border,
    borderWidth: 1.2,
    borderRadius: RADIUS,
    paddingRight: 12,
  },
  eyeBtn: { paddingHorizontal: 8 },
  eyeTxt: { fontSize: 18 },
  error: { color: 'crimson', marginTop: 10 },
  primaryBtn: {
    marginTop: 22,
    backgroundColor: UI.btn,
    paddingVertical: 16,
    borderRadius: 26,
    alignItems: 'center',
    elevation: 3,
  },
  primaryText: { color: '#fff', fontSize: 18, fontWeight: '700', letterSpacing: 1.1 },
});
