import { useQuery } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AppButton } from '@/components/AppButton';
import { PageHeader } from '@/components/PageHeader';
import { Screen } from '@/components/Screen';
import { colors, radius, shadows, spacing } from '@/constants/theme';
import { useAuth } from '@/hooks/useAuth';
import { useHold } from '@/hooks/useHold';
import { getRedeemQuote } from '@/services/redeem.service';

export default function RedeemConfirmScreen() {
  const { token } = useAuth();
  const { createHold, isCreatingHold } = useHold();
  const params = useLocalSearchParams<{ amountCents?: string; venueId?: string }>();
  const amountCents = Number(params.amountCents ?? 0);
  const venueId = params.venueId ?? '';

  const { data, isLoading, error } = useQuery({
    queryKey: ['redeem-quote', amountCents, venueId, token],
    queryFn: () => getRedeemQuote(amountCents, venueId, token),
    enabled: amountCents > 0 && Boolean(venueId),
  });

  const confirm = async () => {
    if (!data) return;

    try {
      const hold = await createHold({ amountCents: data.amountCents, venueId: data.venueId });
      router.replace({
        pathname: '/redeem/success',
        params: { holdId: hold.id },
      });
    } catch (caught) {
      Alert.alert('Could not create hold', caught instanceof Error ? caught.message : 'Try again');
    }
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.container}>
        <PageHeader
          eyebrow="Server hold"
          title="Confirm"
          subtitle="This creates a short-lived hold. The barcode stays the same."
        />

        <View style={styles.card}>
          {isLoading ? <ActivityIndicator color={colors.primary} /> : null}
          {error ? <Text style={styles.error}>Could not prepare redemption.</Text> : null}
          {data ? (
            <>
              <Summary label="Venue" value={data.venueName} />
              <Summary label="Discount" value={formatMoney(data.amountCents)} />
              <Summary label="Points required" value={data.pointsCost.toLocaleString()} />
            </>
          ) : null}
        </View>

        <AppButton title="Create hold" onPress={confirm} loading={isCreatingHold} disabled={!data} icon="time-outline" />
        <AppButton title="Back" onPress={() => router.back()} variant="secondary" icon="arrow-back-outline" />
      </ScrollView>
    </Screen>
  );
}

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.summaryRow}>
      <Text style={styles.summaryLabel}>{label}</Text>
      <Text style={styles.summaryValue}>{value}</Text>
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
  card: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.md,
    ...shadows.subtle,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  summaryLabel: {
    color: colors.muted,
    fontWeight: '800',
  },
  summaryValue: {
    color: colors.text,
    fontWeight: '900',
    fontSize: 16,
    flexShrink: 1,
    textAlign: 'right',
  },
  error: {
    color: colors.danger,
    fontWeight: '700',
  },
});
