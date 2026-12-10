import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import ListScreen from '../screens/ListScreen';
import DetailScreen from '../screens/DetailScreen';
import SavedScreen from '../screens/SavedScreen';
import { useFavorites } from '../context/FavoritesContext';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

/**
 * Alt Sekmeler (Bottom Tab Navigator):
 * "Liste" ve "Kaydedilenler" ekranları burada yer alır.
 *
 * Ek Kural 10 (Sekme Rozeti - ZORUNLU):
 * Kaydedilenler sekmesinde kayıt sayısını gösteren rozet (tabBarBadge),
 * kayıt eklenip çıkarılınca Context üzerinden anında güncellenir.
 */
function MainTabNavigator() {
  const { savedPokemons } = useFavorites();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: {
          backgroundColor: '#2e7d32',
        },
        headerTintColor: '#ffffff',
        headerTitleStyle: {
          fontWeight: '800',
        },
        tabBarActiveTintColor: '#2e7d32',
        tabBarInactiveTintColor: '#78909c',
        tabBarStyle: {
          height: 62,
          paddingBottom: 8,
          paddingTop: 6,
          backgroundColor: '#ffffff',
          borderTopColor: '#dcedc8',
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '700',
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName = 'leaf';
          if (route.name === 'Liste') {
            iconName = focused ? 'leaf' : 'leaf-outline';
          } else if (route.name === 'Kaydedilenler') {
            iconName = focused ? 'bookmark' : 'bookmark-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Liste"
        component={ListScreen}
        options={{
          title: 'Çimen Pokédex',
          tabBarLabel: 'Liste',
        }}
      />

      <Tab.Screen
        name="Kaydedilenler"
        component={SavedScreen}
        options={{
          title: 'Kaydedilenler',
          tabBarLabel: 'Kaydedilenler',
          // Ek Kural 10: Kaydedilenler sekmesinde kayıt sayısını gösteren dinamik rozet
          tabBarBadge: savedPokemons.length,
          tabBarBadgeStyle: {
            backgroundColor: '#c62828',
            color: '#ffffff',
            fontWeight: '800',
            fontSize: 11,
          },
        }}
      />
    </Tab.Navigator>
  );
}

/**
 * Ana Navigasyon Yapısı (Stack Navigator):
 * Alt sekmeleri (MainTabs) kapsar ve bir kayda tıklandığında
 * Detay ekranını (DetailScreen) bunların üstünde açar.
 */
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#2e7d32',
          },
          headerTintColor: '#ffffff',
          headerTitleStyle: {
            fontWeight: '800',
          },
        }}
      >
        <Stack.Screen
          name="MainTabs"
          component={MainTabNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Detay"
          component={DetailScreen}
          options={{
            title: 'Pokémon Detayı',
            headerBackTitle: 'Geri',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
