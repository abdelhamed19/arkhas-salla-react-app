import React, { useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { Image } from 'expo-image';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp, RouteProp } from '@react-navigation/native-stack';
import { useProductDetail } from '../hooks/useProducts';
import { useLanguageStore } from '../stores/languageStore';
import { StorePrice } from '../components/StorePrice';
import type { BestStorePrice, StorePrice as StorePriceType } from '../types';
import type { RootStackParamList } from '../../App';
import { colors, spacing, typography, radius } from '../constants/theme';

type Nav   = NativeStackNavigationProp<RootStackParamList, 'ProductDetail'>;
type Route = RouteProp<RootStackParamList, 'ProductDetail'>;

function groupPricesByStore(prices: StorePriceType[]): BestStorePrice[] {
  const map = new Map<number, BestStorePrice>();

  for (const entry of prices) {
    const storeId = entry.store.id;
    const price   = parseFloat(entry.price);
    const inStock = entry.in_stock === 1;
    const existing = map.get(storeId);

    if (!existing) {
      map.set(storeId, {
        store:     entry.store,
        bestPrice: price,
        inStock,
        history:   entry.price_history.data,
        scrapedAt: entry.scraped_at,
      });
    } else {
      if (
        (inStock && !existing.inStock) ||
        (inStock === existing.inStock && price < existing.bestPrice)
      ) {
        map.set(storeId, {
          store:     entry.store,
          bestPrice: price,
          inStock,
          history:   [...existing.history, ...entry.price_history.data],
          scrapedAt: entry.scraped_at,
        });
      } else {
        existing.history = [...existing.history, ...entry.price_history.data];
      }
    }
  }

  return Array.from(map.values())
    .filter(s => s.store.is_active === 1)
    .sort((a, b) => {
      if (a.inStock !== b.inStock) return a.inStock ? -1 : 1;
      return a.bestPrice - b.bestPrice;
    });
}

export const ProductDetailScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const route      = useRoute<Route>();
  const { productId } = route.params;
  const { t, language, isRTL } = useLanguageStore();

  const { data, isLoading, isError } = useProductDetail(productId);
  const product = data?.results;

  const groupedPrices = useMemo(() => {
    if (!product?.prices?.data) return [];
    return groupPricesByStore(product.prices.data);
  }, [product?.prices?.data]);

  const cheapestInStock = groupedPrices.find(p => p.inStock);
  const inStockCount    = groupedPrices.filter(p => p.inStock).length;

  // Name and category based on language
  const productName    = product ? (language === 'ar' ? product.name_ar    : product.name_en)    : '';
  const altName        = product ? (language === 'ar' ? product.name_en    : product.name_ar)    : '';
  const categoryName   = product ? (language === 'ar' ? product.category.name_ar : product.category.name_en) : '';

  const formatPrice = (price: number) =>
    price.toLocaleString(language === 'ar' ? 'ar-EG' : 'en-EG', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  if (isLoading) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.loadingText}>{t('loading')}</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (isError || !product) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{t('connectionError')}</Text>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.backBtnText}>{t('backBtn')}</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={[styles.header, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <View style={[styles.backIcon, { transform: [{ rotate: isRTL ? '135deg' : '-45deg' }] }]} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { textAlign: 'center' }]} numberOfLines={1}>
          {productName}
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        {/* Hero card */}
        <View style={styles.heroCard}>
          <Image source={{ uri: product.image_url }} style={styles.productImage} contentFit="cover" transition={300} />
          <View style={[styles.heroInfo, { alignItems: isRTL ? 'flex-end' : 'flex-start' }]}>
            <View style={styles.categoryPill}>
              <Text style={styles.categoryText}>{categoryName}</Text>
            </View>
            <Text style={[styles.productNamePrimary, { textAlign: isRTL ? 'right' : 'left' }]}>
              {productName}
            </Text>
            <Text style={[styles.productNameAlt, { textAlign: isRTL ? 'right' : 'left' }]}>
              {altName}
            </Text>
            {product.barcode && (
              <Text style={[styles.barcode, { textAlign: isRTL ? 'right' : 'left' }]}>
                {t('barcode')} {product.barcode}
              </Text>
            )}
          </View>
        </View>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{groupedPrices.length}</Text>
            <Text style={styles.statLabel}>{t('stores')}</Text>
          </View>
          <View style={[styles.statCard, styles.statCardCenter]}>
            <Text style={[styles.statValue, { color: colors.success }]}>{inStockCount}</Text>
            <Text style={styles.statLabel}>{t('available')}</Text>
          </View>
          <View style={styles.statCard}>
            {cheapestInStock ? (
              <>
                <Text style={[styles.statValue, { color: colors.primary }]}>
                  {Math.round(cheapestInStock.bestPrice).toLocaleString(language === 'ar' ? 'ar-EG' : 'en-EG')}
                </Text>
                <Text style={styles.statLabel}>{t('lowestPrice')} ({t('currency')})</Text>
              </>
            ) : (
              <>
                <Text style={[styles.statValue, { color: colors.danger }]}>—</Text>
                <Text style={styles.statLabel}>{t('notAvailable')}</Text>
              </>
            )}
          </View>
        </View>

        {/* Cheapest banner */}
        {cheapestInStock && (
          <View style={styles.cheapestBanner}>
            <Text style={[styles.cheapestBannerText, { textAlign: isRTL ? 'right' : 'left' }]}>
              {t('cheapestAt')}{' '}
              <Text style={styles.cheapestBannerStore}>{cheapestInStock.store.name}</Text>
              {' '}{t('at')}{' '}
              <Text style={styles.cheapestBannerPrice}>
                {formatPrice(cheapestInStock.bestPrice)} {t('currency')}
              </Text>
            </Text>
          </View>
        )}

        {/* Prices section title */}
        <Text style={[styles.sectionTitle, { textAlign: isRTL ? 'right' : 'left' }]}>
          {t('pricesInStores')}
          <Text style={styles.sectionHint}>  ({t('tapForHistory')})</Text>
        </Text>

        {groupedPrices.map((storePrice) => (
          <StorePrice
            key={storePrice.store.id}
            storePrice={storePrice}
            isCheapest={cheapestInStock?.store.id === storePrice.store.id && storePrice.inStock}
            rank={0}
          />
        ))}

        {groupedPrices.length === 0 && (
          <View style={styles.noPrices}>
            <Text style={styles.noPricesText}>{t('noPrices')}</Text>
          </View>
        )}

        <View style={{ height: spacing.xxl }} />
      </ScrollView>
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
    fontSize: typography.base,
    fontWeight: typography.semibold,
    color: colors.textPrimary,
    marginHorizontal: spacing.sm,
  },
  scroll: { flex: 1 },
  scrollContent: { padding: spacing.lg },
  heroCard: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    marginBottom: spacing.md,
  },
  productImage: {
    width: '100%',
    height: 220,
    backgroundColor: colors.bgOverlay,
  },
  heroInfo: {
    padding: spacing.md,
  },
  categoryPill: {
    backgroundColor: colors.primaryDim,
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    marginBottom: spacing.sm,
  },
  categoryText: {
    fontSize: typography.xs,
    color: colors.primary,
    fontWeight: typography.medium,
  },
  productNamePrimary: {
    fontSize: typography.xl,
    fontWeight: typography.bold,
    color: colors.textPrimary,
    lineHeight: 30,
    marginBottom: 4,
  },
  productNameAlt: {
    fontSize: typography.base,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  barcode: {
    fontSize: typography.xs,
    color: colors.textMuted,
    fontFamily: 'monospace',
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.bgCard,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    alignItems: 'center',
  },
  statCardCenter: { borderColor: colors.borderStrong },
  statValue: {
    fontSize: typography.xl,
    fontWeight: typography.bold,
    color: colors.textPrimary,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: typography.xs,
    color: colors.textMuted,
    textAlign: 'center',
  },
  cheapestBanner: {
    backgroundColor: '#1A1608',
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  cheapestBannerText: {
    fontSize: typography.sm,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  cheapestBannerStore: {
    color: colors.textPrimary,
    fontWeight: typography.semibold,
  },
  cheapestBannerPrice: {
    color: colors.primary,
    fontWeight: typography.bold,
  },
  sectionTitle: {
    fontSize: typography.base,
    fontWeight: typography.semibold,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  sectionHint: {
    fontSize: typography.xs,
    fontWeight: typography.regular,
    color: colors.textMuted,
  },
  noPrices: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  noPricesText: {
    fontSize: typography.base,
    color: colors.textMuted,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.md,
  },
  loadingText: {
    fontSize: typography.base,
    color: colors.textSecondary,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.lg,
  },
  errorText: {
    fontSize: typography.lg,
    color: colors.textSecondary,
  },
  backBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radius.full,
  },
  backBtnText: {
    fontSize: typography.base,
    fontWeight: typography.semibold,
    color: colors.bg,
  },
});