// src/screens/ProfileScreen.tsx
import React, { useCallback, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { RouteProp, CompositeNavigationProp } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { RootStackParamList, MainTabParamList } from '@/navigation/types';
import colors from '@/theme/colors';
import spacing from '@/theme/spacing';

type TabNav = BottomTabNavigationProp<MainTabParamList, 'Profile'>;
type StackNav = NativeStackNavigationProp<RootStackParamList>;
type Nav = CompositeNavigationProp<TabNav, StackNav>;

type Props = {
  route: RouteProp<MainTabParamList, 'Profile'>;
  navigation: Nav;
};

const { width } = Dimensions.get('window');
const GAP = 12;
const CARD = (width - spacing.lg * 2 - GAP) / 2;

const Logo = require('@/assets/images/logo.png');
const Crown = require('@/assets/images/crown.png');

function makeBatch(from: number, size = 8) {
  return Array.from({ length: size }, (_, i) => `https://picsum.photos/seed/p${from + i}/700/700`);
}

const HEADER_H = 56;

export default function ProfileScreen({ route, navigation }: Props) {
  const insets = useSafeAreaInsets();

  const email = route.params?.email ?? 'nutrivio@example.com';
  const username = useMemo(() => email.split('@')[0] || 'nutrivio', [email]);

  const [page, setPage] = useState(1);
  const [images, setImages] = useState<string[]>(() => makeBatch(1));

  const loadMore = useCallback(() => {
    const next = page + 1;
    setImages(prev => prev.concat(makeBatch(next * 8)));
    setPage(next);
  }, [page]);

  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8} style={styles.leftBtn}>
          <Feather name="chevron-left" size={28} color={colors.text} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Goals')} hitSlop={8} style={styles.centerLogo}>
          <Image source={Logo} style={styles.logo} />
        </TouchableOpacity>

        <View style={styles.rightBtns}>
          <TouchableOpacity onPress={() => navigation.navigate('Premium')} hitSlop={8}>
            <Image source={Crown} style={styles.crown} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('ProfileMenu')} hitSlop={8} style={{ marginLeft: 14 }}>
            <Feather name="menu" size={26} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.infoRow}>
        <View style={styles.avatar}>
          <Feather name="user" size={28} color={colors.bg} />
        </View>
        <Text style={styles.name}>{username}</Text>
        <View style={styles.infoActions}>
          <TouchableOpacity onPress={() => navigation.navigate('Favorites')} hitSlop={8}>
            <Feather name="heart" size={26} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('ProfileAdd')} hitSlop={8} style={{ marginLeft: 16 }}>
            <Feather name="plus-square" size={26} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={images}
        keyExtractor={(uri, idx) => `${uri}-${idx}`}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between', paddingHorizontal: spacing.lg }}
        ItemSeparatorComponent={() => <View style={{ height: GAP }} />}
        contentContainerStyle={{ paddingTop: spacing.md, paddingBottom: insets.bottom + 120 }}
        renderItem={({ item }) => (
          <Image source={{ uri: item }} style={{ width: CARD, height: CARD, borderRadius: 8 }} />
        )}
        showsVerticalScrollIndicator={false}
        onEndReachedThreshold={0.3}
        onEndReached={loadMore}
      />

      <View style={[styles.bottomBar, { paddingBottom: Math.max(16, insets.bottom) }]}>
        <TouchableOpacity onPress={() => navigation.navigate('Home')} hitSlop={8}>
          <Feather name="home" size={22} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => {}} hitSlop={8}>
          <Feather name="user" size={22} color="#fff" />
        </TouchableOpacity>

        <View pointerEvents="box-none" style={[styles.fabContainer, { bottom: 28 }]}>
          <View style={styles.camFab}>
            <Feather name="camera" size={24} color="#fff" />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },

  header: { height: HEADER_H, justifyContent: 'center' },
  leftBtn: { position: 'absolute', left: spacing.lg, top: (HEADER_H - 28) / 2, height: 28, justifyContent: 'center' },
  centerLogo: { position: 'absolute', left: '50%', transform: [{ translateX: -18 }], top: (HEADER_H - 36) / 2 },
  logo: { width: 36, height: 36, resizeMode: 'contain' },
  rightBtns: { position: 'absolute', right: spacing.lg, top: (HEADER_H - 28) / 2, flexDirection: 'row', alignItems: 'center' },
  crown: { width: 28, height: 28, resizeMode: 'contain' },

  infoRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.lg, paddingVertical: spacing.md },
  avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#cda47e', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  name: { fontSize: 18, fontWeight: '600', color: colors.text },
  infoActions: { flexDirection: 'row', marginLeft: 'auto', alignItems: 'center' },

  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 96,
    backgroundColor: '#e48c88',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
  },

  fabContainer: { position: 'absolute', left: 0, right: 0, alignItems: 'center' },
  camFab: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#b04d47',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
  },
});
