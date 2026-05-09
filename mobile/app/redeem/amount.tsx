import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AppButton } from '@/components/AppButton';
import { AppInput } from '@/components/AppInput';
import { PageHeader } from '@/components/PageHeader';
import { Screen } from '@/components/Screen';
import { colors, radius, shadows, spacing, typography } from '@/constants/theme';
import { useDiscover } from '@/hooks/useDiscover';

const PRESET_AMOUNTS = [5, 10, 20, 50];

export default function RedeemAmountScreen() {
  const params = useLocalSearchParams<{ venueId?: string }>();
  const { data = [] } = useDiscover();
  const redeemableVenues = data.filter((venue) => venue.acceptsRedemption);
  const selectedVenue = useMemo(
    () => redeemableVenues.find((venue) => venue.id === params.venueId) ?? redeemableVenues[0],
    [params.venueId, redeemableVenues],
  );
  const [amount, setAmount] = useState('10');

  const amountCents = Math.round(Number(amount || 0) * 100);
  const canContinue = Boolean(selectedVenue && amountCents >= 100);

  const continueToConfirm = () => {
    if (!selectedVenue) return;

    router.push({
      pathname: '/redeem/confirm',
      params: {
        venueId: selectedVenue.id,
        amountCents: String(amountCents),
      },
    });
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <PageHeader
          eyebrow="Create hold"
          title="Redeem"
          subtitle="Choose the discount amount. The venue confirms it after scanning your barcode."
        />

        <View style={styles.card}>
          <Text style={styles.label}>Venue</Text>
          <Text style={styles.venue}>{selectedVenue?.name ?? 'Loading venues'}</Text>
          <Text style={styles.helper}>POS discount only. No in-app payment is taken.</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Amount</Text>
          <AppInput
            label="AUD amount"
            keyboardType="decimal-pad"
            value={amount}
            onChangeText={setAmount}
            placeholder="10.00"
          />

          <View style={styles.presets}>
            {PRESET_AMOUNTS.map((value) => {
              const selected = Number(amount) === value;
              return (
                <Pressable
                  key={value}
                  accessibilityRole="button"
                  onPress={() => setAmount(String(value))}
                  style={({ pressed }) => [styles.preset, selected && styles.presetSelected, pressed && styles.presetPressed]}
                >
                  <Text style={[styles.presetText, selected && styles.presetTextSelected]}>{'$' + value}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <AppButton title="Continue" onPress={continueToConfirm} disabled={!canContinue} icon="arrow-forward-outline" />
      </ScrollView>
    </Screen>
  );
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
  label: {
    ...typography.caption,
    color: colors.primary,
    textTransform: 'uppercase',
  },
  venue: {
    color: colors.text,
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '900',
  },
  helper: {
    color: colors.muted,
    fontWeight: '700',
  },
  presets: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  preset: {
    flex: 1,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  presetSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  presetPressed: {
    opacity: 0.84,
  },
  presetText: {
    color: colors.text,
    fontWeight: '900',
  },
  presetTextSelected: {
    color: colors.surfaceRaised,
  },
});
