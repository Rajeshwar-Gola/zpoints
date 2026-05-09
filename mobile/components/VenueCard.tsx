import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, shadows, spacing } from '@/constants/theme';
import type { Venue } from '@/types/api';

type Props = {
  venue: Venue;
  onPress: () => void;
};

export function VenueCard({ venue, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={!venue.acceptsRedemption}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.pressed,
        !venue.acceptsRedemption && styles.disabled,
      ]}
    >
      <View style={[styles.mark, { backgroundColor: venue.heroColor }]}>
        <Text style={styles.markText}>{venue.name.slice(0, 1)}</Text>
      </View>

      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text style={styles.name} numberOfLines={1}>{venue.name}</Text>
          <View style={styles.rating}>
            <Ionicons name="star" size={12} color={colors.gold} />
            <Text style={styles.ratingText}>{venue.rating.toFixed(1)}</Text>
          </View>
        </View>
        <Text style={styles.meta}>{venue.category} - {venue.distanceLabel}</Text>
        <Text style={styles.reward}>{venue.rewardsLabel}</Text>
      </View>

      <Ionicons
        name={venue.acceptsRedemption ? 'chevron-forward' : 'time-outline'}
        size={18}
        color={colors.muted}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    ...shadows.subtle,
  },
  pressed: {
    backgroundColor: colors.surfaceMuted,
  },
  disabled: {
    opacity: 0.62,
  },
  mark: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markText: {
    color: colors.surfaceRaised,
    fontWeight: '900',
    fontSize: 22,
  },
  body: {
    flex: 1,
    gap: 4,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  name: {
    flex: 1,
    color: colors.text,
    fontSize: 16,
    fontWeight: '900',
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  ratingText: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '700',
  },
  meta: {
    color: colors.muted,
    fontSize: 13,
  },
  reward: {
    color: colors.clay,
    fontWeight: '900',
    fontSize: 13,
  },
});
