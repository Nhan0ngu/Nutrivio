// src/navigation/index.tsx
import React, { useEffect, useState } from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator, NativeStackNavigationOptions } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import firestore from '@react-native-firebase/firestore';
import { useAuth } from '@/store/auth';

// Screens
import LoginScreen from '@/screens/auth/LoginScreen';
import RegisterScreen from '@/screens/auth/RegisterScreen';
import ForgotScreen from '@/screens/auth/ForgotScreen';

import GoalsScreen from '@/screens/GoalsScreen';
import PersonalInfoScreen from '@/screens/PersonalInfoScreen';
import ReviewTargetsScreen from '@/screens/ReviewTargetsScreen';

import HomeScreen from '@/screens/HomeScreen';
import FeedsScreen from '@/screens/FeedsScreen';
import FavoritesScreen from '@/screens/FavoritesScreen';
import ProfileScreen from '@/screens/ProfileScreen';

import DishDetailScreen from '@/screens/DishDetailScreen';
import RecipeStepsScreen from '@/screens/RecipeStepsScreen';
import PremiumScreen from '@/screens/PremiumScreen';
import ProfileMenuScreen from '@/screens/ProfileMenuScreen';
import ProfileAddScreen from '@/screens/ProfileAddScreen';
import ProfileEditScreen from '@/screens/ProfileEditScreen';
import SupportScreen from '@/screens/SupportScreen';

// Types
import type { RootStackParamList, MainTabParamList, FeedsStackParamList } from './types';
export type { RootStackParamList, MainTabParamList, FeedsStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();
const FeedsStack = createNativeStackNavigator<FeedsStackParamList>();
const noHeader: NativeStackNavigationOptions = { headerShown: false };

function FeedsStackNavigator() {
  return (
    <FeedsStack.Navigator screenOptions={noHeader}>
      <FeedsStack.Screen name="FeedsHome" component={FeedsScreen} />
      <FeedsStack.Screen name="DishDetail" component={DishDetailScreen} />
      <FeedsStack.Screen name="RecipeSteps" component={RecipeStepsScreen} />
    </FeedsStack.Navigator>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Feeds" component={FeedsStackNavigator} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  const { user, loading } = useAuth();
  const [checkingTargets, setCheckingTargets] = useState(true);
  const [hasTargets, setHasTargets] = useState(false);

  useEffect(() => {
    let unsub: undefined | (() => void);
    if (!user) {
      setHasTargets(false);
      setCheckingTargets(false);
      return;
    }
    unsub = firestore()
      .collection('users')
      .doc(user.uid)
      .onSnapshot(
        (doc) => {
          const data = doc.data() as any;
          setHasTargets(!!data?.targets);
          setCheckingTargets(false);
        },
        () => setCheckingTargets(false)
      );
    return () => { if (unsub) unsub(); };
  }, [user]);

  if (loading) return null;

  const theme = { ...DefaultTheme, colors: { ...DefaultTheme.colors, background: '#FAF7EA' } };

  return (
    <NavigationContainer theme={theme}>
      <Stack.Navigator screenOptions={noHeader}>
        {!user ? (
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
            <Stack.Screen name="Forgot" component={ForgotScreen} />
          </>
        ) : checkingTargets ? (
          <>
            <Stack.Screen name="__boot" component={() => null as any} />
          </>
        ) : hasTargets ? (
          <>
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen name="Premium" component={PremiumScreen} />
            <Stack.Screen name="ProfileMenu" component={ProfileMenuScreen} />
            <Stack.Screen name="ProfileAdd" component={ProfileAddScreen} />
            <Stack.Screen name="ProfileEdit" component={ProfileEditScreen} />
            <Stack.Screen name="Support" component={SupportScreen} />
            <Stack.Screen name="DishDetail" component={DishDetailScreen} />
            <Stack.Screen name="RecipeSteps" component={RecipeStepsScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="Goals" component={GoalsScreen} />
            <Stack.Screen name="PersonalInfo" component={PersonalInfoScreen} />
            <Stack.Screen name="ReviewTargets" component={ReviewTargetsScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
