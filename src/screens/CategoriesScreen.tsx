import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAllCategories } from '../hooks/useProducts';
import { useLanguageStore } from '../stores/languageStore';
import type { Category } from '../types';
import type { RootStackParamList } from '../../App';
import { colors, spacing, typography, radius } from '../constants/theme';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Categories'>;

const { width } = Dimensions.get('window');
const CARD_SIZE = (width - spacing.lg * 2 - spacing.md) / 2; // 2 columns

export const CategoriesScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { t, language, isRTL } = useLanguageStore();

  const { data, isLoading, isError, refetch } = useAllCategories();
  const categories = data?.results ?? [];

  const handleCategoryPress = (cat: Category) => {
    navigation.navigate('CategoryProducts', {
      categoryId:   cat.id,
      categoryName: language === 'ar' ? cat.name_ar : cat.name_en,
    });
  };

  const renderCategory = ({ item }: { item: Category }) => {
    const name = language === 'ar' ? item.name_ar : item.name_en;

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => handleCategoryPress(item)}
        activeOpacity={0.8}
      >
        {/* Category image */}
        <View style={styles.imageWrapper}>
          <Image
            source={{ uri: item.image_url }}
            style={styles.image}
            contentFit="cover"
            transition={250}
          />
          {/* Dark overlay for text readability */}
          <View style={styles.overlay} />
        </View>

        {/* Category name */}
        <View style={styles.nameContainer}>
          <Text style={styles.name} numberOfLines={2}>
            {name}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>

      {/* Header */}
      <View style={[styles.header, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <View style={[styles.backIcon, { transform: [{ rotate: isRTL ? '135deg' : '-45deg' }] }]} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('allCategories')}</Text>
        <View style={{ width: 40 }} />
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
          <TouchableOpacity style={styles.retryBtn} onPress={() => refetch()}>
            <Text style={styles.retryBtnText}>{t('retry')}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={categories}
          keyExtractor={(item) => String(item.id)}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={renderCategory}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },

  // ── Header ──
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
    fontSize: typography.lg,
    fontWeight: typography.bold,
    color: colors.textPrimary,
    flex: 1,
    textAlign: 'center',
  },

  // ── Grid ──
  listContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  card: {
    width: CARD_SIZE,
    height: CARD_SIZE,
    borderRadius: radius.xl,
    overflow: 'hidden',
    backgroundColor: colors.bgCard,
    borderWidth: 1,
    borderColor: colors.border,
  },
  imageWrapper: {
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(13, 15, 20, 0.52)',
  },
  nameContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.md,
    paddingTop: spacing.xl,
    // Gradient-like fade using a semi-transparent bg
    backgroundColor: 'rgba(13, 15, 20, 0.7)',
  },
  name: {
    fontSize: typography.base,
    fontWeight: typography.bold,
    color: '#FFFFFF',
    textAlign: 'center',
  },

  // ── States ──
  centerState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.sm,
  },
  stateIcon: { fontSize: 48 },
  stateTitle: {
    fontSize: typography.lg,
    fontWeight: typography.semibold,
    color: colors.textPrimary,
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