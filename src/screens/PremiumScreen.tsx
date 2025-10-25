// src/screens/PremiumScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, Pressable, Image, ScrollView, SafeAreaView } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@/navigation';
import colors from '@/theme/colors';

const Logo = require('@/assets/images/logo.png');
const Crown = require('@/assets/images/crown.png');

type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function PremiumScreen() {
  const navigation = useNavigation<Nav>();

  const goBackToGoals = () => {
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.navigate('Goals');
  };

  return (
    <SafeAreaView style={s.root}>
      <View style={s.header}>
        <Pressable hitSlop={12} onPress={goBackToGoals} style={s.headerBtn}>
          <Feather name="chevron-left" size={28} color={colors.text} />
        </Pressable>

        <Pressable onPress={goBackToGoals} hitSlop={12} style={s.logoWrap}>
          <Image source={Logo} style={s.logo} resizeMode="contain" />
        </Pressable>

        <View style={s.headerBtn}>
          <Image source={Crown} style={s.crown} resizeMode="contain" />
        </View>
      </View>

      <ScrollView contentContainerStyle={s.scroll}>
        <View style={s.card}>
          <Text style={s.title}>
            <Text style={s.titleLeft}>Nutrivio </Text>
            <Text style={s.titleRight}>Premium</Text>
          </Text>

          <View style={s.badgeRow}>
            <Image source={Logo} style={s.badgeIcon} />
            <Text style={s.badgeText}>Premium</Text>
          </View>

          <Text style={s.desc}>
            1 tài khoản Premium{'\n'}
            Huỷ bất cứ lúc nào{'\n'}
            Đăng kí hoặc thanh toán 1 lần
          </Text>

          <Pressable style={[s.plan, s.planBg]} onPress={() => {}}>
            <Text style={s.planMain}>
              Lần đầu sử dụng chỉ với:{'\n'}
              <Text style={s.planStrong}>29.000đ / 1 tháng</Text>
            </Text>
            <Text style={s.planSub}>Sau đó là 49.000đ / 1 tháng</Text>
          </Pressable>

          <Pressable style={[s.plan, s.planBg]} onPress={() => {}}>
            <Text style={s.planMain}>
              Lần đầu sử dụng chỉ với:{'\n'}
              <Text style={s.planStrong}>500.000đ / 1 năm</Text>
            </Text>
            <Text style={s.planSub}>Sau đó là 588.000đ / 1 năm</Text>
          </Pressable>

          <Text style={s.payTitle}>Hình thức thanh toán:</Text>
          <View style={s.methods}>
            <Feather name="credit-card" size={30} color="#1f1f1f" />
            <Text style={s.methodChip}>MoMo</Text>
            <Text style={s.methodChip}>VISA</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const CARD_SHADOW = {
  shadowColor: '#000',
  shadowOpacity: 0.08,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 4 },
  elevation: 4,
};

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },

  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 4,
  },
  headerBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  logoWrap: { flex: 1, alignItems: 'center' },
  logo: { width: 42, height: 42 },
  crown: { width: 26, height: 26 },

  scroll: { paddingHorizontal: 20, paddingBottom: 40 },

  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 18,
    marginTop: 8,
    ...CARD_SHADOW,
  },

  title: { fontSize: 30, lineHeight: 34, marginBottom: 6 },
  titleLeft: { color: '#C07A86', fontWeight: '800' },
  titleRight: { color: '#BD8E2D', fontWeight: '900' },

  badgeRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  badgeIcon: { width: 18, height: 18, marginRight: 8 },
  badgeText: { fontSize: 16, color: '#BD8E2D', fontWeight: '800' },

  desc: { fontSize: 18, color: '#000', lineHeight: 26, marginBottom: 12 },

  plan: {
    borderRadius: 32,
    paddingVertical: 18,
    paddingHorizontal: 20,
    marginTop: 14,
  },
  planBg: { backgroundColor: '#F2C3C7' }, 
  planMain: { fontSize: 20, fontWeight: '800', color: '#1c1c1c', lineHeight: 28 },
  planStrong: { fontWeight: '900' },
  planSub: { fontSize: 16, color: '#2c2c2c', marginTop: 6 },

  payTitle: { textAlign: 'center', fontSize: 18, fontWeight: '600', marginTop: 14, color: '#000' },
  methods: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    paddingTop: 12,
  },
  methodChip: {
    borderWidth: 1,
    borderColor: '#d9d9d9',
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 14,
    fontSize: 16,
    fontWeight: '700',
    color: '#1f1f1f',
  },
});
