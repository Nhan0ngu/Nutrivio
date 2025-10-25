// src/screens/ProfileEditScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '@/navigation/types';

import colors from '@/theme/colors';
import spacing from '@/theme/spacing';

type Nav = NativeStackNavigationProp<RootStackParamList, 'ProfileEdit'>;
type Props = {
  navigation: Nav;
  route: RouteProp<RootStackParamList, 'ProfileEdit'>;
};

const Logo = require('@/assets/images/logo.png');
const Crown = require('@/assets/images/crown.png');

export default function ProfileEditScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();

  const [name, setName] = useState('Nutrivio');
  const [email, setEmail] = useState('nutrivio@gmail.com');
  const [password, setPassword] = useState('**********');
  const [dob, setDob] = useState('13/05/2025');

  const handleSave = () => {
    // ở đây bạn có thể gọi API để lưu thông tin, mình demo bằng Alert
    Alert.alert('Thành công', 'Đã cập nhật thông tin');

    setTimeout(() => {
      navigation.navigate('ProfileMenu'); // quay lại menu
    }, 1500);
  };

  return (
    <View style={[s.root, { paddingTop: insets.top + 12 }]}>
      {/* HEADER */}
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <Feather name="chevron-left" size={28} color={colors.text} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Goals')} hitSlop={8}>
          <Image source={Logo} style={s.logo} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Premium')} hitSlop={8}>
          <Image source={Crown} style={s.crown} />
        </TouchableOpacity>
      </View>

      <Text style={s.title}>Chỉnh Sửa Thông Tin</Text>

      <View style={s.avatar}>
        <Feather name="user" size={64} color="#fff" />
      </View>

      <View style={s.form}>
        <Text style={s.label}>Tên</Text>
        <TextInput style={s.input} value={name} onChangeText={setName} />

        <Text style={s.label}>Email</Text>
        <TextInput style={s.input} value={email} onChangeText={setEmail} />

        <Text style={s.label}>Mật khẩu</Text>
        <TextInput
          style={s.input}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <Text style={s.label}>Ngày sinh</Text>
        <TextInput style={s.input} value={dob} onChangeText={setDob} />
      </View>

      <TouchableOpacity style={s.saveBtn} onPress={handleSave}>
        <Text style={s.saveText}>Lưu</Text>
      </TouchableOpacity>
    </View>
  );
}

const AVATAR = '#B66461';
const PINK = '#E48C88';

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  logo: { width: 36, height: 36, resizeMode: 'contain' },
  crown: { width: 28, height: 28, resizeMode: 'contain' },

  title: {
    marginTop: 12,
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    color: colors.text,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: AVATAR,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginVertical: 18,
  },
  form: { paddingHorizontal: spacing.xl, gap: 10 },
  label: { fontSize: 16, fontWeight: '600', color: colors.text, marginTop: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
    color: colors.text,
    backgroundColor: '#fff',
  },
  saveBtn: {
    marginTop: 24,
    alignSelf: 'center',
    backgroundColor: PINK,
    paddingVertical: 12,
    paddingHorizontal: 36,
    borderRadius: 24,
  },
  saveText: { fontSize: 18, fontWeight: '700', color: '#fff' },
});
