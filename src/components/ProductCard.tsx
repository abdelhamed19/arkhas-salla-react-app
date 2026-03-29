import React, { memo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import type { Product } from '../types';
import { useLanguageStore } from '../stores/languageStore';
import { colors, radius, spacing, typography } from '../constants/theme';

interface ProductCardProps {
  product: Product;
  onPress: (product: Product) => void;
}

const blurhash = 'L6PZfSi_.AyE_3t7t7R**0o#DgR4';

export const ProductCard: React.FC<ProductCardProps> = memo(({ product, onPress }) => {
  const { t, language, isRTL } = useLanguageStore();

  // Show name based on language
  const primaryName   = language === 'ar' ? product.name_ar : product.name_en;
  const secondaryName = language === 'ar' ? product.name_en : product.name_ar;
  const categoryName  = language === 'ar' ? product.category.name_ar : product.category.name_en;

  const formattedPrice = product.avg_price.toLocaleString(
    language === 'ar' ? 'ar-EG' : 'en-EG',
    { minimumFractionDigits: 0, maximumFractionDigits: 0 }
  );

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(product)}
      activeOpacity={0.75}
    >
      {/* Image */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: product.image_url }}
          style={styles.image}
          placeholder={blurhash}
          contentFit="cover"
          transition={200}
        />
      </View>

      {/* Info */}
      <View style={[styles.info, { alignItems: isRTL ? 'flex-end' : 'flex-start' }]}>
        <View style={styles.categoryPill}>
          <Text style={styles.categoryText}>{categoryName}</Text>
        </View>
        <Text style={[styles.primaryName, { textAlign: isRTL ? 'right' : 'left' }]} numberOfLines={2}>
          {primaryName}
        </Text>
        <Text style={[styles.secondaryName, { textAlign: isRTL ? 'right' : 'left' }]} numberOfLines={1}>
          {secondaryName}
        </Text>
        <View style={[styles.priceRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
          <Text style={styles.priceLabel}>{t('avgPrice')}</Text>
          <Text style={styles.price}>
            {formattedPrice}
            <Text style={styles.currency}> {t('currency')}</Text>
          </Text>
        </View>
      </View>

      {/* Chevron */}
      <View style={styles.chevron}>
        <View style={{
          width: 8, height: 8,
          borderTopWidth: 1.5,
          borderRightWidth: 1.5,
          borderColor: colors.textMuted,
          transform: [{ rotate: isRTL ? '225deg' : '45deg' }],
        }} />
      </View>
    </TouchableOpacity>
  );
});

ProductCard.displayName = 'ProductCard';

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  imageContainer: {
    width: 72,
    height: 72,
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.bgOverlay,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  info: {
    flex: 1,
    marginHorizontal: spacing.md,
  },
  categoryPill: {
    backgroundColor: colors.primaryDim,
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    marginBottom: spacing.xs,
  },
  categoryText: {
    fontSize: typography.xs,
    color: colors.primary,
    fontWeight: typography.medium,
  },
  primaryName: {
    fontSize: typography.base,
    fontWeight: typography.semibold,
    color: colors.textPrimary,
    lineHeight: 22,
    marginBottom: 2,
  },
  secondaryName: {
    fontSize: typography.sm,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  priceRow: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  priceLabel: {
    fontSize: typography.xs,
    color: colors.textMuted,
  },
  price: {
    fontSize: typography.lg,
    fontWeight: typography.bold,
    color: colors.primary,
  },
  currency: {
    fontSize: typography.sm,
    fontWeight: typography.regular,
    color: colors.textSecondary,
  },
  chevron: {
    marginLeft: spacing.xs,
    justifyContent: 'center',
    alignItems: 'center',
    width: 16,
    height: 16,
  },
});