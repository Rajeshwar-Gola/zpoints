import { Ionicons } from '@expo/vector-icons';
import type { DimensionValue } from 'react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { colors, radius, shadows, spacing, typography } from '@/constants/theme';
import type { WalletSummary } from '@/types/api';

type Props = {
  wallet: WalletSummary;
  onBarcodePress: () => void;
  onRedeemPress: () => void;
};

function formatMoney(cents: number) {
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
  }).format(cents / 100);
}

export function MagicWallet({ wallet, onBarcodePress, onRedeemPress }: Props) {
  const tierProgress = Math.min(1, wallet.tier.currentPoints / wallet.tier.nextTierPoints);
  const tierFillWidth = (tierProgress * 100 + '%') as DimensionValue;

  return (
    <Animated.View entering={FadeInDown.duration(350)} style={styles.card}>
      <View style={styles.header}>
        <View style={styles.balanceBlock}>
          <Text style={styles.eyebrow}>Spending power</Text>
          <Text style={styles.powerValue}>{formatMoney(wallet.spendingPowerCents)}</Text>
          <Text style={styles.pointsLine}>{wallet.availablePoints.toLocaleString()} points available</Text>
        </View>
        <Pressable accessibilityRole="button" onPress={onBarcodePress} style={styles.barcodeButton}>
          <Ionicons name="barcode-outline" size={24} color={colors.primary} />
        </Pressable>
      </View>

      <View style={styles.actionRow}>
        <Pressable accessibilityRole="button" onPress={onBarcodePress} style={styles.secondaryAction}>
          <Ionicons name="scan-outline" size={18} color={colors.surfaceRaised} />
          <Text style={styles.secondaryActionText}>Show barcode</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={onRedeemPress} style={styles.primaryAction}>
          <Text style={styles.primaryActionText}>Redeem</Text>
          <Ionicons name="arrow-forward" size={16} color={colors.text} />
        </Pressable>
      </View>

      <View style={styles.contextStrip}>
        <Ionicons name="restaurant-outline" size={18} color={colors.accent} />
        <Text style={styles.contextText}>One barcode for earning and redeeming at connected local venues.</Text>
      </View>

      <View style={styles.tierBox}>
        <View style={styles.tierHeader}>
          <Text style={styles.tierName}>{wallet.tier.name}</Text>
          <Text style={styles.tierNext}>to {wallet.tier.nextTierName}</Text>
        </View>
        <View style={styles.track}>
          <View style={[styles.fill, { width: tierFillWidth }]} />
        </View>
        <Text style={styles.tierHint}>
          {(wallet.tier.nextTierPoints - wallet.tier.currentPoints).toLocaleString()} points to next tier
        </Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.lg,
    ...shadows.card,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  balanceBlock: {
    flex: 1,
  },
  eyebrow: {
    ...typography.caption,
    color: colors.eucalyptus,
    textTransform: 'uppercase',
  },
  powerValue: {
    marginTop: spacing.xs,
    ...typography.display,
    color: colors.surfaceRaised,
  },
  pointsLine: {
    marginTop: spacing.xs,
    color: 'rgba(255,253,248,0.78)',
    fontSize: 14,
    fontWeight: '700',
  },
  barcodeButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.surfaceRaised,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  secondaryAction: {
    flex: 1,
    minHeight: 48,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: 'rgba(255,253,248,0.32)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  secondaryActionText: {
    color: colors.surfaceRaised,
    fontWeight: '800',
  },
  primaryAction: {
    minHeight: 48,
    borderRadius: radius.md,
    backgroundColor: colors.accent,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  primaryActionText: {
    color: colors.text,
    fontWeight: '900',
  },
  contextStrip: {
    borderRadius: radius.md,
    backgroundColor: 'rgba(23,32,24,0.18)',
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  contextText: {
    flex: 1,
    color: 'rgba(255,253,248,0.86)',
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '700',
  },
  tierBox: {
    gap: spacing.sm,
  },
  tierHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  tierName: {
    color: colors.accent,
    fontWeight: '900',
  },
  tierNext: {
    color: 'rgba(255,253,248,0.72)',
    fontWeight: '700',
  },
  track: {
    height: 8,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(255,253,248,0.25)',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
  },
  tierHint: {
    color: 'rgba(255,253,248,0.74)',
    fontSize: 13,
  },
});
