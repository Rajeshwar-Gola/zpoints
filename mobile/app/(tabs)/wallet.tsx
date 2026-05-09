import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { MagicWallet } from '@/components/MagicWallet';
import { PageHeader } from '@/components/PageHeader';
import { Screen } from '@/components/Screen';
import { colors, radius, shadows, spacing, typography } from '@/constants/theme';
import { useHold } from '@/hooks/useHold';
import { useWallet } from '@/hooks/useWallet';

export default function WalletScreen() {
  const { data, isLoading, error } = useWallet();
  const { activeHold } = useHold();

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <PageHeader
          eyebrow="Local dining network"
          title="Wallet"
          subtitle="Spend loyalty value at connected venues with one permanent barcode."
        />
        {isLoading ? <ActivityIndicator color={colors.primary} /> : null}
        {error ? <Text style={styles.error}>Could not load wallet.</Text> : null}

        {data ? (
          <MagicWallet
            wallet={data}
            onBarcodePress={() => router.push('/barcode')}
            onRedeemPress={() => router.push('/redeem/amount')}
          />
        ) : null}

        {activeHold ? (
          <Pressable accessibilityRole="button" onPress={() => router.push('/redeem/success')} style={styles.holdCard}>
            <View style={styles.holdIcon}>
              <Ionicons name="time-outline" size={20} color={colors.clay} />
            </View>
            <View style={styles.holdText}>
              <Text style={styles.holdTitle}>Active redemption hold</Text>
              <Text style={styles.holdSubtitle}>{activeHold.venueName} - {formatMoney(activeHold.amountCents)}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.muted} />
          </Pressable>
        ) : null}

        {data ? (
          <Animated.View entering={FadeInDown.delay(120).duration(350)} style={styles.metrics}>
            <Metric label="Pending" value={data.pendingPoints.toLocaleString()} tone="green" />
            <Metric label="Lifetime" value={data.lifetimePoints.toLocaleString()} tone="blue" />
            <Metric label="Expiring" value={data.expiringPoints.toLocaleString()} tone="wattle" />
          </Animated.View>
        ) : null}
      </ScrollView>
    </Screen>
  );
}

function Metric({ label, value, tone }: { label: string; value: string; tone: 'green' | 'blue' | 'wattle' }) {
  return (
    <View style={styles.metric}>
      <View style={[styles.metricBar, tone === 'blue' && styles.metricBarBlue, tone === 'wattle' && styles.metricBarWattle]} />
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

function formatMoney(cents: number) {
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
  }).format(cents / 100);
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.lg,
    gap: spacing.md,
    paddingBottom: spacing.xl,
  },
  holdCard: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    ...shadows.subtle,
  },
  holdIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.claySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  holdText: {
    flex: 1,
  },
  holdTitle: {
    color: colors.text,
    fontWeight: '900',
  },
  holdSubtitle: {
    marginTop: 2,
    color: colors.muted,
    fontSize: 13,
  },
  metrics: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  metric: {
    flex: 1,
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  metricBar: {
    height: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    marginBottom: spacing.sm,
  },
  metricBarBlue: {
    backgroundColor: colors.harbour,
  },
  metricBarWattle: {
    backgroundColor: colors.accent,
  },
  metricValue: {
    ...typography.sectionTitle,
    color: colors.text,
  },
  metricLabel: {
    marginTop: spacing.xs,
    color: colors.muted,
    fontSize: 12,
    fontWeight: '700',
  },
  error: {
    color: colors.danger,
    fontWeight: '700',
  },
});
