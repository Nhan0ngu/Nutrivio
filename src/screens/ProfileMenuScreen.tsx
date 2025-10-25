import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import colors from '@/theme/colors';
import spacing from '@/theme/spacing';
import Feather from 'react-native-vector-icons/Feather';
import { useAuth } from '@/store/auth';

type Props = { navigation: any };

export default function ProfileMenuScreen({ navigation }: Props) {
  const { user, signOut } = useAuth();
  const username = user?.email?.split('@')[0] || 'Nutrivio';

  const handleLogout = async () => {
    await signOut();
  };

  return (
    <View style={s.root}>
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <Feather name="chevron-left" size={28} color={colors.text} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Goals')} hitSlop={8}>
          <Image source={require('@/assets/images/logo.png')} style={s.logo} />
        </TouchableOpacity>

        <View style={s.headerRight}>
          <TouchableOpacity onPress={() => navigation.navigate('Premium')} hitSlop={8}>
            <Image source={require('@/assets/images/crown.png')} style={s.crown} />
          </TouchableOpacity>
          <Feather name="menu" size={26} color={colors.text} />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: spacing.xl, paddingBottom: 28 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ alignItems: 'center', marginTop: 18 }}>
          <View style={s.avatar}>
            <Feather name="user" size={72} color="#fff" />
          </View>
          <Text style={s.name}>{username}</Text>

          <TouchableOpacity style={s.editBtn} onPress={() => navigation.navigate('ProfileEdit')} hitSlop={8}>
            <Text style={s.editText}>Chỉnh sửa</Text>
          </TouchableOpacity>
        </View>

        <View style={s.separator} />

        <MenuItem
          left={<Image source={require('@/assets/images/crown.png')} style={{ width: 24, height: 24 }} />}
          label="Gói Premium của bạn"
          onPress={() => navigation.navigate('Premium')}
        />
        <MenuItem
          left={<Feather name="heart" size={22} color={colors.text} />}
          label="Bộ sưu tập"
          onPress={() => navigation.navigate('Favorites')}
        />
        <MenuItem
          left={<Feather name="plus-square" size={22} color={colors.text} />}
          label="Đăng bài"
          onPress={() => navigation.navigate('ProfileAdd')}
        />
        <MenuItem
          left={<Feather name="credit-card" size={22} color={colors.text} />}
          label="Quản lý phương thức thanh toán"
          onPress={() => navigation.navigate('Support')}
        />
        <MenuItem
          left={<Feather name="edit-3" size={22} color={colors.text} />}
          label="Hỗ trợ"
          onPress={() => navigation.navigate('Support')}
        />

        <TouchableOpacity style={s.logoutBtn} onPress={handleLogout}>
          <Text style={s.logoutText}>Đăng Xuất</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

function MenuItem({
  left,
  label,
  onPress,
}: {
  left: React.ReactNode;
  label: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={s.rowItem} onPress={onPress} activeOpacity={0.7}>
      <View style={{ width: 28, alignItems: 'center' }}>{left}</View>
      <Text style={s.itemLabel}>{label}</Text>
      <Feather name="chevron-right" size={20} color={colors.subtext} />
    </TouchableOpacity>
  );
}

const PINK = '#E48C88';
const AVATAR = '#B66461';
const NAVY = '#26354F';

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  logo: { width: 36, height: 36, resizeMode: 'contain' },
  crown: { width: 24, height: 24, resizeMode: 'contain' },
  avatar: {
    width: 230,
    height: 230,
    borderRadius: 115,
    backgroundColor: AVATAR,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  name: { marginTop: 16, fontSize: 38, fontWeight: '700', color: colors.text },
  editBtn: {
    marginTop: 18,
    backgroundColor: PINK,
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 22,
  },
  editText: { color: '#fff', fontWeight: '700', fontSize: 18, letterSpacing: 0.3 },
  separator: { height: 1, backgroundColor: '#CFCFCF', marginVertical: 22 },
  rowItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14 },
  itemLabel: { flex: 1, marginLeft: 14, fontSize: 18, color: colors.text },
  logoutBtn: {
    alignSelf: 'center',
    marginTop: 22,
    backgroundColor: NAVY,
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 22,
    minWidth: 220,
    alignItems: 'center',
  },
  logoutText: { color: '#fff', fontWeight: '800', fontSize: 20, letterSpacing: 0.4 },
});
