// src/screens/auth/LoginScreen.tsx
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import auth from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { useAuth } from '@/store/auth';

const UI = {
  bg: '#FAF7EA',
  text: '#2B2B2B',
  sub: '#8A8A8A',
  border: '#1E1E1E',
  btn: '#26354F',
  placeholder: '#B7B7B7',
};

export default function LoginScreen() {
  const { signIn, resetPassword, requireVerified, resendVerification } = useAuth();
  const [hide, setHide] = useState(true);
  const [remember, setRemember] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [unverified, setUnverified] = useState(false);

  useEffect(() => {
    GoogleSignin.configure({
      webClientId:
        '1058542647065-g9anvos1853ol7u8cuknu45ad179cuu9.apps.googleusercontent.com',
      offlineAccess: false,
    });
  }, []);

  const onLogin = async () => {
    setErr('');
    setBusy(true);
    setUnverified(false);
    try {
      await signIn(email.trim(), password);
      const ok = await requireVerified();
      if (!ok) {
        setUnverified(true);
        await auth().signOut();
        throw new Error('Email chưa xác minh. Vui lòng kiểm tra hộp thư và bấm nút xác minh.');
      }
    } catch (e: any) {
      setErr(e?.message ?? 'Đăng nhập thất bại');
    } finally {
      setBusy(false);
    }
  };

  const onForgot = async () => {
    if (!email) return setErr('Nhập email trước khi đặt lại mật khẩu.');
    try {
      setErr('');
      await resetPassword(email.trim());
      alert('Đã gửi email đặt lại mật khẩu.');
    } catch (e: any) {
      setErr(e?.message ?? 'Không gửi được email đặt lại mật khẩu.');
    }
  };

  const onResendVerify = async () => {
    try {
      setBusy(true);
      await resendVerification();
      alert('Đã gửi lại email xác minh.');
    } catch (e: any) {
      setErr(e?.message ?? 'Gửi lại email xác minh thất bại.');
    } finally {
      setBusy(false);
    }
  };

  const onGoogleSignIn = async () => {
    setErr('');
    setBusy(true);
    try {
      await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
      const res: any = await GoogleSignin.signIn();
      let idToken: string | undefined =
        res?.idToken ?? res?.data?.idToken ?? undefined;

      if (!idToken) {
        const tokens: any = await GoogleSignin.getTokens().catch(() => null);
        idToken = tokens?.idToken ?? idToken;
      }

      if (!idToken) throw new Error('Thiếu idToken');
      const credential = auth.GoogleAuthProvider.credential(idToken);
      await auth().signInWithCredential(credential);
    } catch (e: any) {
      console.warn('Google sign-in error:', e);
      setErr(
        'Đăng nhập Google thất bại – kiểm tra Web Client ID, SHA-1/256 và google-services.json.'
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.logoWrap}>
          <View style={styles.logoCircle} />
          <Text style={styles.brand}>Nutrivio</Text>
          <View style={styles.progressRow}>
            <View style={styles.progressFill} />
            <View style={styles.progressRemain} />
          </View>
        </View>

        <View style={styles.field}>
          <TextInput
            placeholder="Email"
            placeholderTextColor={UI.placeholder}
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
            returnKeyType="next"
          />
        </View>

        <View style={styles.field}>
          <View style={styles.inputRow}>
            <TextInput
              placeholder="Mật khẩu"
              placeholderTextColor={UI.placeholder}
              secureTextEntry={hide}
              style={[styles.input, { flex: 1, borderWidth: 0 }]}
              autoCapitalize="none"
              value={password}
              onChangeText={setPassword}
              returnKeyType="done"
            />
            <Pressable onPress={() => setHide(!hide)} style={styles.eyeBtn} hitSlop={10}>
              <Text style={styles.eyeTxt}>{hide ? '🙈' : '👁️'}</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.row}>
          <Pressable style={styles.rememberRow} onPress={() => setRemember(!remember)} hitSlop={8}>
            <View style={[styles.checkbox, remember && styles.checkboxOn]} />
            <Text style={styles.rememberText}>Ghi nhớ mật khẩu</Text>
          </Pressable>

          <Pressable onPress={onForgot}>
            <Text style={styles.forgot}>Quên mật khẩu?</Text>
          </Pressable>
        </View>

        {!!err && <Text style={styles.error}>{err}</Text>}
        {unverified && (
          <Pressable onPress={onResendVerify} style={{ marginTop: 8 }}>
            <Text style={{ color: UI.btn, textDecorationLine: 'underline' }}>
              Gửi lại email xác minh
            </Text>
          </Pressable>
        )}

        <Pressable onPress={onLogin} style={styles.primaryBtn} disabled={busy}>
          {busy ? <ActivityIndicator color="#fff" /> : <Text style={styles.primaryText}>ĐĂNG NHẬP</Text>}
        </Pressable>

        <View style={styles.divider}>
          <View style={styles.line} />
          <Text style={styles.or}>HOẶC</Text>
          <View style={styles.line} />
        </View>

        <View style={styles.social}>
          <Pressable onPress={() => {}}>
            <Text style={styles.socialIcon}>f</Text>
          </Pressable>
          <View style={{ width: 36 }} />
          <Pressable onPress={onGoogleSignIn}>
            <Text style={styles.socialIcon}>G</Text>
          </Pressable>
        </View>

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
  logoCircle: { width: 96, height: 96, borderRadius: 48, backgroundColor: '#E9C88E' },
  brand: { marginTop: 14, fontSize: 36, fontWeight: '800', color: '#D28C8A', letterSpacing: 1 },
  progressRow: { flexDirection: 'row', width: '55%', marginTop: 14 },
  progressFill: { height: 4, flex: 4, backgroundColor: '#1E1E1E', borderRadius: 2 },
  progressRemain: { height: 4, flex: 6, backgroundColor: '#E5E1D6', borderRadius: 2, marginLeft: 10 },
  field: { marginTop: 18 },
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
  row: { marginTop: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rememberRow: { flexDirection: 'row', alignItems: 'center' },
  checkbox: { width: 22, height: 22, borderRadius: 5, borderWidth: 1.5, borderColor: UI.border, marginRight: 10 },
  checkboxOn: { backgroundColor: UI.border },
  rememberText: { color: UI.text, fontSize: 15 },
  forgot: { color: UI.text, fontSize: 15, textDecorationLine: 'underline' },
  primaryBtn: { marginTop: 28, backgroundColor: UI.btn, paddingVertical: 16, borderRadius: 26, alignItems: 'center', elevation: 3 },
  primaryText: { color: '#fff', fontSize: 18, fontWeight: '700', letterSpacing: 1.1 },
  divider: { flexDirection: 'row', alignItems: 'center', marginTop: 28, marginBottom: 10 },
  line: { height: 1.2, backgroundColor: UI.border, flex: 1 },
  or: { marginHorizontal: 16, color: UI.border, letterSpacing: 1 },
  social: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  socialIcon: { fontSize: 32, color: UI.text },
  error: { color: 'crimson', marginTop: 10 },
});
