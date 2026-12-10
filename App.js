import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { FavoritesProvider } from './src/context/FavoritesContext';
import AppNavigator from './src/navigation/AppNavigator';

/**
 * BSM447 Mobil Uygulama Geliştirme Dönem Ödevi
 * Öğrenci No: B231210050
 * Konu: K19 Pokédex (PokeAPI) - Varyant: c. Çimen (Grass)
 * Ek Kural: 10 - Sekme Rozeti (Tab Badge)
 */
export default function App() {
  return (
    <SafeAreaProvider>
      <FavoritesProvider>
        <StatusBar style="light" backgroundColor="#2e7d32" />
        <AppNavigator />
      </FavoritesProvider>
    </SafeAreaProvider>
  );
}
