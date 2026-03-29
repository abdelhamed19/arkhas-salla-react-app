import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useProducts } from '../hooks/useProducts';
import { useCategories } from '../hooks/useProducts';
import type { ProductFilters } from '../hooks/useProducts';
import { useSearchStore } from '../stores/searchStore';
import { useLanguageStore } from '../stores/languageStore';
import { SearchBar } from '../components/SearchBar';
import { ProductCard } from '../components/ProductCard';
import type { Product, Category } from '../types';
import type { RootStackParamList } from '../../App';
import { colors, spacing, typography, radius } from '../constants/theme';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Home'>;

const PRICE_ORDER_OPTIONS = (t: (k: any) => string) => [
  { label: t('filterAll'),     value: undefined          as undefined },
  { label: t('filterLowest'),  value: 'ASC'              as const     },
  { label: t('filterHighest'), value: 'DESC'             as const     },
];

export const HomeScreen: React.FC = () => {
  const navigation     = useNavigation<Nav>();
  const { addSearch }  = useSearchStore();
  const { t, language, toggleLanguage, isRTL } = useLanguageStore();

  const [searchText,        setSearchText]        = useState('');
  const [selectedCategory,  setSelectedCategory]  = useState<number | undefined>(undefined);
  const [priceOrder,        setPriceOrder]        = useState<ProductFilters['price_order']>(undefined);

  const filters: ProductFilters = {
    name:        searchText.trim() || undefined,
    category:    selectedCategory,
    price_order: priceOrder,
  };

  const { data, isLoading, isError, refetch, isFetching } = useProducts(filters);
  const { data: catData, isLoading: catLoading }           = useCategories();

  const products   = data?.results?.data ?? [];
  const categories = catData?.results    ?? [];

  const handleProductPress = useCallback((product: Product) => {
    navigation.navigate('ProductDetail', {
      productId:   product.id,
      productName: language === 'ar' ? product.name_ar : product.name_en,
    });
  }, [navigation, language]);

  const handleSearchSubmit = useCallback(() => {
    if (searchText.trim()) addSearch(searchText.trim());
  }, [searchText, addSearch]);

  const handleBrowseAllCategories = useCallback(() => {
    navigation.navigate('Categories');
  }, [navigation]);

  // ── Category chip ──────────────────────────────────────────────────────────
  const CategoryChip = ({ cat }: { cat: Category | null }) => {
    const id       = cat?.id;
    const label    = cat === null
      ? t('catAll')
      : (language === 'ar' ? cat.name_ar : cat.name_en);
    const isActive = selectedCategory === id;

    return (
      <TouchableOpacity
        style={[styles.categoryChip, isActive && styles.categoryChipActive]}
        onPress={() => setSelectedCategory(id)}
        activeOpacity={0.7}
      >
        <Text style={[styles.categoryChipText, isActive && styles.categoryChipTextActive]}>
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  // ── List header ────────────────────────────────────────────────────────────
  const ListHeader = (
    <View style={styles.listHeader}>

      {/* Price order */}
      <View style={[styles.priceOrderRow, { justifyContent: isRTL ? 'flex-end' : 'flex-start' }]}>
        {PRICE_ORDER_OPTIONS(t).map((opt) => (
          <TouchableOpacity
            key={String(opt.value)}
            style={[styles.priceChip, priceOrder === opt.value && styles.priceChipActive]}
            onPress={() => setPriceOrder(opt.value)}
            activeOpacity={0.7}
          >
            <Text style={[styles.priceChipText, priceOrder === opt.value && styles.priceChipTextActive]}>
              {opt.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Category chips row */}
      <View style={styles.categoryRow}>
        {catLoading ? (
          <ActivityIndicator size="small" color={colors.primary} style={{ marginVertical: spacing.sm }} />
        ) : (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryScroll}
          >
            {/* "All" chip */}
            <CategoryChip cat={null} />

            {/* Dynamic chips from API */}
            {categories.map((cat) => (
              <CategoryChip key={cat.id} cat={cat} />
            ))}

            {/* Browse all button */}
            <TouchableOpacity
              style={styles.browseAllBtn}
              onPress={handleBrowseAllCategories}
              activeOpacity={0.7}
            >
              <Text style={styles.browseAllText}>{t('browseCategories')} ←</Text>
            </TouchableOpacity>
          </ScrollView>
        )}
      </View>

      {/* Results count */}
      <View style={styles.resultsHeader}>
        <Text style={styles.resultsCount}>
          {isLoading ? t('loading') : `${products.length} ${t('products')}`}
        </Text>
        {isFetching && !isLoading && (
          <ActivityIndicator size="small" color={colors.primary} />
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>

      {/* Fixed top */}
      <View style={styles.topSection}>
        <View style={styles.header}>
          <View style={[styles.headerTextBlock, { alignItems: isRTL ? 'flex-end' : 'flex-start' }]}>
            <Text style={styles.appName}>{t('appName')}</Text>
            <Text style={styles.tagline}>{t('tagline')}</Text>
          </View>
          <TouchableOpacity style={styles.langBtn} onPress={toggleLanguage} activeOpacity={0.7}>
            <Text style={styles.langBtnText}>{language === 'ar' ? 'EN' : 'ع'}</Text>
          </TouchableOpacity>
        </View>

        <SearchBar
          value={searchText}
          onChangeText={setSearchText}
          onSubmit={handleSearchSubmit}
          placeholder={t('searchPlaceholder')}
          isRTL={isRTL}
        />
      </View>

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
          ListHeaderComponent={ListHeader}
          renderItem={({ item }) => (
            <ProductCard product={item} onPress={handleProductPress} />
          )}
          ListEmptyComponent={
            <View style={styles.centerState}>
              <Text style={styles.stateIcon}>🔍</Text>
              <Text style={styles.stateTitle}>{t('noResults')}</Text>
              <Text style={styles.stateSubtitle}>{t('noResultsSub')}</Text>
            </View>
          }
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          initialNumToRender={8}
          maxToRenderPerBatch={8}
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

  topSection: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  headerTextBlock: { flex: 1 },
  appName: {
    fontSize: typography.xxl,
    fontWeight: typography.bold,
    color: colors.primary,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: typography.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  langBtn: {
    width: 42, height: 42,
    borderRadius: radius.md,
    backgroundColor: colors.bgCard,
    borderWidth: 1,
    borderColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: spacing.md,
  },
  langBtnText: {
    fontSize: typography.base,
    fontWeight: typography.bold,
    color: colors.primary,
  },

  // ── List header ──
  listHeader: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  priceOrderRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  priceChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bgCard,
  },
  priceChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  priceChipText: {
    fontSize: typography.sm,
    color: colors.textSecondary,
    fontWeight: typography.medium,
  },
  priceChipTextActive: {
    color: colors.bg,
    fontWeight: typography.bold,
  },

  // ── Category chips ──
  categoryRow: {
    marginBottom: spacing.xs,
  },
  categoryScroll: {
    gap: spacing.sm,
    paddingBottom: spacing.sm,
    paddingRight: spacing.sm,
  },
  categoryChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bgCard,
  },
  categoryChipActive: {
    backgroundColor: colors.primaryDim,
    borderColor: colors.primary,
  },
  categoryChipText: {
    fontSize: typography.sm,
    color: colors.textSecondary,
    fontWeight: typography.medium,
  },
  categoryChipTextActive: {
    color: colors.primary,
    fontWeight: typography.bold,
  },

  // ── Browse all button ──
  browseAllBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: colors.primaryDim,
  },
  browseAllText: {
    fontSize: typography.sm,
    color: colors.primary,
    fontWeight: typography.bold,
  },

  // ── Results count ──
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: spacing.sm,
  },
  resultsCount: {
    fontSize: typography.sm,
    color: colors.textMuted,
    fontWeight: typography.medium,
  },

  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },

  // ── States ──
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
    marginTop: spacing.sm,
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radius.full,
  },
  retryBtnText: {
    fontSize: typography.base,
    fontWeight: typography.semibold,
    color: colors.bg,
  },
});