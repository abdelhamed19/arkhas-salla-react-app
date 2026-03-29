import React from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import { colors, radius, spacing, typography } from '../constants/theme';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit?: () => void;
  placeholder?: string;
  autoFocus?: boolean;
  isRTL?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
  onSubmit,
  placeholder = 'ابحث عن منتج...',
  autoFocus = false,
  isRTL = true,
}) => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.iconLeft}>
        <SearchIcon />
      </View>

      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmit}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        autoFocus={autoFocus}
        returnKeyType="search"
        textAlign={isRTL ? 'right' : 'left'}
        autoCorrect={false}
        autoCapitalize="none"
        selectionColor={colors.primary}
      />

      {value.length > 0 && (
        <TouchableOpacity
          style={styles.clearBtn}
          onPress={() => onChangeText('')}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <ClearIcon />
        </TouchableOpacity>
      )}
    </View>
  );
};

const SearchIcon = () => (
  <View style={{ width: 18, height: 18, justifyContent: 'center', alignItems: 'center' }}>
    <View style={{ width: 12, height: 12, borderRadius: 6, borderWidth: 2, borderColor: colors.textMuted }} />
    <View style={{ position: 'absolute', bottom: 1, right: 1, width: 6, height: 2, borderRadius: 1, backgroundColor: colors.textMuted, transform: [{ rotate: '45deg' }] }} />
  </View>
);

const ClearIcon = () => (
  <View style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: colors.textMuted, justifyContent: 'center', alignItems: 'center' }}>
    <View style={{ width: 8, height: 1.5, backgroundColor: colors.bg, transform: [{ rotate: '45deg' }], position: 'absolute' }} />
    <View style={{ width: 8, height: 1.5, backgroundColor: colors.bg, transform: [{ rotate: '-45deg' }], position: 'absolute' }} />
  </View>
);

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgInput,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    height: 48,
  },
  iconLeft: {
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: typography.base,
    fontWeight: typography.regular,
    paddingVertical: 0,
    ...Platform.select({ android: { paddingTop: 0, paddingBottom: 0 } }),
  },
  clearBtn: {
    marginLeft: spacing.sm,
  },
});