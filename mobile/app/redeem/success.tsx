import { router } from 'expo-router';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AppButton } from '@/components/AppButton';
import { BarcodeDisplay } from '@/components/BarcodeDisplay';
import { PageHeader } from '@/components/PageHeader';
import { Screen } from '@/components/Screen';
import { colors, radius, shadows, spacing, typography } from '@/constants/theme';
import { useHold } from '@/hooks/useHold';

export default function RedeemSuccessScreen() {
  const { activeHold, isHoldLoading } = useHold();

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.container}>
        <PageHeader
          eyebrow="Ready at counter"
          title="Hold ready"
          subtitle="Show your permanent barcode. Staff applies the POS discount after scan."
        />

        {isHoldLoading ? <ActivityIndicator color={colors.primary} /> : null}

        {activeHold ? (
          <View style={styles.card}>
            <Text style={styles.venue}>{activeHold.venueName}</Text>
            <Text style={styles.amount}>{formatMoney(activeHold.amountCents)}</Text>
            <BarcodeDisplay
              value={activeHold.barcodeValue}
              displayValue={activeHold.barcodeDisplayValue}
              height={110}
            />
            <Text style={styles.expiry}>
              Expires in {Math.max(0, Math.ceil((new Date(activeHold.expiresAt).getTime() - Date.now()) / 60000))} min
            </Text>
          </View>
        ) : (
          <View style={styles.card}>
            <Text style={styles.empty}>No active hold</Text>
          </View>
        )}

        <AppButton title="Back to wallet" onPress={() => router.replace('/wallet')} icon="wallet-outline" />
      </ScrollView>
    </Screen>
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
  card: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.md,
    alignItems: 'center',
    ...shadows.card,
  },
  venue: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '900',
  },
  amount: {
    ...typography.display,
    color: colors.clay,
  },
  expiry: {
    color: colors.muted,
    fontWeight: '800',
  },
  empty: {
    color: colors.muted,
    fontWeight: '800',
  },
});
