// App.tsx
import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';

import RootNavigator from './src/navigation';
import { FavoritesProvider } from '@/store/favorites';
import AuthProvider from '@/store/auth'; 
import colors from '@/theme/colors';

Feather.loadFont();
AntDesign.loadFont();

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AuthProvider>
          <FavoritesProvider>
            <StatusBar barStyle="dark-content" backgroundColor={colors.bg} />
            {/* RootNavigator đã tự bọc NavigationContainer + theme */}
            <RootNavigator />
          </FavoritesProvider>
        </AuthProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
