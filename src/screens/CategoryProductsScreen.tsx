import React, { useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp, RouteProp } from '@react-navigation/native-stack';
import { useProducts } from '../hooks/useProducts';
import { useLanguageStore } from '../stores/languageStore';
import { ProductCard } from '../components/ProductCard';
import type { Product } from '../types';
import type { RootStackParamList } from '../../App';
import { colors, spacing, typography, radius } from '../constants/theme';

type Nav   = NativeStackNavigationProp<RootStackParamList, 'CategoryProducts'>;
type Route = RouteProp<RootStackParamList, 'CategoryProducts'>;

export const CategoryProductsScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const route      = useRoute<Route>();
  const { categoryId, categoryName } = route.params;
  const { t, language, isRTL } = useLanguageStore();

  const { data, isLoading, isError, refetch, isFetching } = useProducts({
    category: categoryId,
  });

  const products = data?.results?.data ?? [];

  const handleProductPress = useCallback((product: Product) => {
    navigation.navigate('ProductDetail', {
      productId:   product.id,
      productName: language === 'ar' ? product.name_ar : product.name_en,
    });
  }, [navigation, language]);

  return (
    <SafeAreaView style={styles.safe}>

      {/* Header */}
      <View style={[styles.header, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <View style={[styles.backIcon, { transform: [{ rotate: isRTL ? '135deg' : '-45deg' }] }]} />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {categoryName}
        </Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Results count bar */}
      {!isLoading && !isError && (
        <View style={styles.countBar}>
          <Text style={styles.countText}>
            {products.length} {t('products')}
          </Text>
          {isFetching && (
            <ActivityIndicator size="small" color={colors.primary} />
          )}
        </View>
      )}

      {/* Content */}
      {isLoading ? (
        <View style={styles.centerState}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.stateText}>{t('loading')}</Text>
        </View>
      ) : isError ? (
        <View style={styles.centerState}>
          <Text style={styles.stateIcon}>⚠️</Text>
          <Text style={styles.stateTitle}>{t('connectionError')}</Text>
          <Text style={styles.stateSubtitle}>{t('connectionErrorSub')}</Text>
          <TouchableOpacity style={styles.retryBtn} onPress={() => refetch()}>
            <Text style={styles.retryBtnText}>{t('retry')}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <ProductCard product={item} onPress={handleProductPress} />
          )}
          ListEmptyComponent={
            <View style={styles.centerState}>
              <Text style={styles.stateIcon}>📦</Text>
              <Text style={styles.stateTitle}>{t('noResults')}</Text>
              <Text style={styles.stateSubtitle}>{t('noResultsSub')}</Text>
            </View>
          }
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          initialNumToRender={8}
          refreshControl={
            <RefreshControl
              refreshing={isFetching && !isLoading}
              onRefresh={refetch}
              tintColor={colors.primary}
              colors={[colors.primary]}
            />
          }
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },

  header: {
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {
    width: 40, height: 40,
    borderRadius: radius.sm,
    backgroundColor: colors.bgCard,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    width: 10, height: 10,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderColor: colors.textPrimary,
    marginLeft: 4,
  },
  headerTitle: {
    flex: 1,
    fontSize: typography.lg,
    fontWeight: typography.bold,
    color: colors.textPrimary,
    textAlign: 'center',
    marginHorizontal: spacing.sm,
  },

  countBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.bgCard,
  },
  countText: {
    fontSize: typography.sm,
    color: colors.textMuted,
    fontWeight: typography.medium,
  },

  listContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },

  centerState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.xl,
  },
  stateIcon: { fontSize: 48 },
  stateTitle: {
    fontSize: typography.lg,
    fontWeight: typography.semibold,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  stateSubtitle: {
    fontSize: typography.base,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  stateText: {
    fontSize: typography.base,
    color: colors.textSecondary,
  },
  retryBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radius.full,
    marginTop: spacing.sm,
  },
  retryBtnText: {
    fontSize: typography.base,
    fontWeight: typography.semibold,
    color: colors.bg,
  },
});