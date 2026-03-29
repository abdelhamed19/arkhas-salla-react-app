import React, { memo, useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  LayoutAnimation, Platform, UIManager,
} from 'react-native';
import { Image } from 'expo-image';
import type { BestStorePrice } from '../types';
import { PriceHistoryChart } from './PriceHistoryChart';
import { useLanguageStore } from '../stores/languageStore';
import { colors, radius, spacing, typography } from '../constants/theme';

if (Platform.OS === 'android') {
  UIManager.setLayoutAnimationEnabledExperimental?.(true);
}

interface StorePriceProps {
  storePrice: BestStorePrice;
  isCheapest: boolean;
  rank: number;
}

export const StorePrice: React.FC<StorePriceProps> = memo(({ storePrice, isCheapest }) => {
  const [expanded, setExpanded] = useState(false);
  const { t, language } = useLanguageStore();

  const toggle = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(!expanded);
  };

  const priceFormatted = storePrice.bestPrice.toLocaleString(
    language === 'ar' ? 'ar-EG' : 'en-EG',
    { minimumFractionDigits: 2, maximumFractionDigits: 2 }
  );

  const lastUpdated = new Date(storePrice.scrapedAt).toLocaleDateString(
    language === 'ar' ? 'ar-EG' : 'en-EG'
  );

  return (
    <TouchableOpacity
      style={[
        styles.card,
        isCheapest && styles.cheapestCard,
        !storePrice.inStock && styles.outOfStockCard,
      ]}
      onPress={toggle}
      activeOpacity={0.8}
    >
      {isCheapest && (
        <View style={styles.cheapestBadge}>
          <Text style={styles.cheapestBadgeText}>{t('cheapest')}</Text>
        </View>
      )}

      <View style={styles.row}>
        <View style={styles.storeInfo}>
          <View style={styles.logoContainer}>
            <Image source={{ uri: storePrice.store.logo_url }} style={styles.logo} contentFit="contain" />
          </View>
          <Text style={styles.storeName}>{storePrice.store.name}</Text>
        </View>

        <View style={styles.priceBlock}>
          {!storePrice.inStock && (
            <Text style={styles.outOfStockLabel}>{t('outOfStock')}</Text>
          )}
          <Text style={[
            styles.price,
            isCheapest && styles.cheapestPrice,
            !storePrice.inStock && styles.outOfStockPrice,
          ]}>
            {priceFormatted}
            <Text style={styles.currency}> {t('currency')}</Text>
          </Text>
        </View>
      </View>

      {expanded && storePrice.history.length > 1 && (
        <View style={styles.chartContainer}>
          <Text style={styles.chartLabel}>{t('priceHistory')}</Text>
          <PriceHistoryChart
            history={storePrice.history}
            currentPrice={storePrice.bestPrice}
            width={260}
            height={64}
          />
          <View style={styles.chartFooter}>
            <Text style={styles.chartFooterText}>
              {t('lastUpdated')} {lastUpdated}
            </Text>
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
});

StorePrice.displayName = 'StorePrice';

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  cheapestCard: {
    borderColor: colors.primary,
    backgroundColor: '#1A1608',
  },
  outOfStockCard: { opacity: 0.55 },
  cheapestBadge: {
    position: 'absolute',
    top: -1,
    left: spacing.md,
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.full,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
  },
  cheapestBadgeText: {
    fontSize: typography.xs,
    fontWeight: typography.bold,
    color: '#0D0F14',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  storeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  logoContainer: {
    width: 36, height: 36,
    borderRadius: radius.sm,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 4,
  },
  logo: { width: 28, height: 28 },
  storeName: {
    fontSize: typography.base,
    fontWeight: typography.semibold,
    color: colors.textPrimary,
  },
  priceBlock: { alignItems: 'flex-end' },
  price: {
    fontSize: typography.xl,
    fontWeight: typography.bold,
    color: colors.textPrimary,
  },
  cheapestPrice: { color: colors.primary },
  outOfStockPrice: {
    textDecorationLine: 'line-through',
    color: colors.textMuted,
  },
  currency: {
    fontSize: typography.sm,
    fontWeight: typography.regular,
    color: colors.textSecondary,
  },
  outOfStockLabel: {
    fontSize: typography.xs,
    color: colors.danger,
    fontWeight: typography.medium,
    marginBottom: 2,
  },
  chartContainer: {
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  chartLabel: {
    fontSize: typography.sm,
    color: colors.textSecondary,
    fontWeight: typography.medium,
    textAlign: 'right',
    marginBottom: spacing.sm,
  },
  chartFooter: {
    marginTop: spacing.xs,
    alignItems: 'flex-end',
  },
  chartFooterText: {
    fontSize: typography.xs,
    color: colors.textMuted,
  },
});