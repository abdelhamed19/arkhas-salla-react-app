import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { HomeScreen }             from './src/screens/HomeScreen';
import { ProductDetailScreen }    from './src/screens/ProductDetailScreen';
import { CategoriesScreen }       from './src/screens/CategoriesScreen';
import { CategoryProductsScreen } from './src/screens/CategoryProductsScreen';
import { useLanguageStore }       from './src/stores/languageStore';
import { colors, spacing, radius, typography } from './src/constants/theme';

// ─── Navigation types ─────────────────────────────────────────────────────────
export type RootStackParamList = {
  Tabs: undefined;
  ProductDetail:     { productId: number; productName: string };
  Categories:        undefined;
  CategoryProducts:  { categoryId: number; categoryName: string };
};

export type TabParamList = {
  Home:          undefined;
  RecentSearches: undefined;
  Account:       undefined;
};

// ─── Query Client ─────────────────────────────────────────────────────────────
const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 2, refetchOnWindowFocus: false },
  },
});

// ─── Placeholder screen ───────────────────────────────────────────────────────
const PlaceholderScreen: React.FC<{ label: string }> = ({ label }) => (
  <View style={{ flex: 1, backgroundColor: colors.bg, justifyContent: 'center', alignItems: 'center' }}>
    <Text style={{ color: colors.textMuted, fontSize: typography.lg }}>{label}</Text>
    <Text style={{ color: colors.textMuted, fontSize: typography.sm, marginTop: spacing.sm }}>
      قريباً / Coming Soon
    </Text>
  </View>
);

// ─── Tab icons ────────────────────────────────────────────────────────────────
const HomeTabIcon = ({ focused }: { focused: boolean }) => (
  <View style={[tabStyles.iconWrap, focused && tabStyles.iconWrapActive]}>
    <View style={{ alignItems: 'center', justifyContent: 'center', width: 20, height: 20 }}>
      <View style={{ width: 0, height: 0, borderLeftWidth: 10, borderRightWidth: 10, borderBottomWidth: 7, borderLeftColor: 'transparent', borderRightColor: 'transparent', borderBottomColor: focused ? colors.primary : colors.tabInactive, position: 'absolute', top: 0 }} />
      <View style={{ width: 12, height: 9, borderRadius: 1, backgroundColor: focused ? colors.primary : colors.tabInactive, position: 'absolute', bottom: 1 }} />
      <View style={{ width: 4, height: 5, borderRadius: 1, backgroundColor: focused ? '#0D0F14' : colors.bg, position: 'absolute', bottom: 1 }} />
    </View>
  </View>
);

const SearchTabIcon = ({ focused }: { focused: boolean }) => (
  <View style={[tabStyles.iconWrap, focused && tabStyles.iconWrapActive]}>
    <View style={{ width: 20, height: 20, justifyContent: 'center', alignItems: 'center' }}>
      <View style={{ width: 14, height: 14, borderRadius: 7, borderWidth: 2, borderColor: focused ? colors.primary : colors.tabInactive }} />
      <View style={{ position: 'absolute', width: 1.5, height: 4, backgroundColor: focused ? colors.primary : colors.tabInactive, bottom: 7, left: 9, borderRadius: 1 }} />
      <View style={{ position: 'absolute', width: 3, height: 1.5, backgroundColor: focused ? colors.primary : colors.tabInactive, bottom: 9, left: 9, borderRadius: 1 }} />
    </View>
  </View>
);

const AccountTabIcon = ({ focused }: { focused: boolean }) => (
  <View style={[tabStyles.iconWrap, focused && tabStyles.iconWrapActive]}>
    <View style={{ width: 20, height: 20, justifyContent: 'center', alignItems: 'center' }}>
      <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: focused ? colors.primary : colors.tabInactive, position: 'absolute', top: 1 }} />
      <View style={{ width: 14, height: 7, borderRadius: 7, borderWidth: 2, borderColor: focused ? colors.primary : colors.tabInactive, borderBottomColor: 'transparent', position: 'absolute', bottom: 0 }} />
    </View>
  </View>
);

// ─── Navigators ───────────────────────────────────────────────────────────────
const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab   = createBottomTabNavigator<TabParamList>();

const TabNavigator: React.FC = () => {
  const { t } = useLanguageStore();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: tabStyles.tabBar,
        tabBarShowLabel: true,
        tabBarLabelStyle: tabStyles.tabLabel,
        tabBarActiveTintColor: colors.tabActive,
        tabBarInactiveTintColor: colors.tabInactive,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: t('tabHome'),
          tabBarIcon: ({ focused }) => <HomeTabIcon focused={focused} />,
        }}
      />
      <Tab.Screen
        name="RecentSearches"
        component={() => <PlaceholderScreen label={t('recentSearches')} />}
        options={{
          tabBarLabel: t('tabRecent'),
          tabBarIcon: ({ focused }) => <SearchTabIcon focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Account"
        component={() => <PlaceholderScreen label={t('account')} />}
        options={{
          tabBarLabel: t('tabAccount'),
          tabBarIcon: ({ focused }) => <AccountTabIcon focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
};

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <NavigationContainer>
        <StatusBar style="light" backgroundColor={colors.bg} />
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Tabs"             component={TabNavigator}           />
          <Stack.Screen name="ProductDetail"    component={ProductDetailScreen}    options={{ animation: 'slide_from_right' }} />
          <Stack.Screen name="Categories"       component={CategoriesScreen}       options={{ animation: 'slide_from_right' }} />
          <Stack.Screen name="CategoryProducts" component={CategoryProductsScreen} options={{ animation: 'slide_from_right' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </QueryClientProvider>
  );
}

const tabStyles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.bgCard,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    height: Platform.OS === 'ios' ? 84 : 64,
    paddingBottom: Platform.OS === 'ios' ? 24 : 8,
    paddingTop: 8,
  },
  tabLabel: { fontSize: 11, fontWeight: '500', marginTop: 2 },
  iconWrap: {
    width: 40, height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconWrapActive: { backgroundColor: colors.primaryDim },
}); 