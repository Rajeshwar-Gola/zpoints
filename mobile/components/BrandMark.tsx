import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { brand, colors, radius, spacing } from '@/constants/theme';

type Props = {
  size?: 'small' | 'large';
  showWordmark?: boolean;
  inverse?: boolean;
  style?: ViewStyle;
};

export function BrandMark({ size = 'small', showWordmark = false, inverse = false, style }: Props) {
  const markSize = size === 'large' ? 72 : 48;
  const zSize = size === 'large' ? 42 : 30;

  return (
    <View style={[styles.container, style]}>
      <View
        style={[
          styles.mark,
          {
            width: markSize,
            height: markSize,
            backgroundColor: inverse ? colors.surfaceWarm : colors.primary,
          },
        ]}
      >
        <Text
          style={[
            styles.z,
            {
              color: inverse ? colors.primary : colors.surface,
              fontSize: zSize,
              lineHeight: zSize + 6,
            },
          ]}
        >
          z
        </Text>
        <View style={[styles.dot, size === 'large' && styles.largeDot]} />
      </View>

      {showWordmark ? (
        <View style={styles.wordmark}>
          <Text style={styles.name}>{brand.name}</Text>
          <Text style={styles.byline}>{brand.byline}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  mark: {
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  z: {
    fontWeight: '900',
    textDecorationLine: 'underline',
    textDecorationColor: colors.primary,
  },
  dot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.accent,
  },
  largeDot: {
    top: 12,
    right: 12,
    width: 14,
    height: 14,
    borderRadius: 7,
  },
  wordmark: {
    gap: 2,
  },
  name: {
    color: colors.text,
    fontSize: 30,
    lineHeight: 34,
    fontWeight: '900',
  },
  byline: {
    color: colors.muted,
    fontWeight: '700',
  },
});
