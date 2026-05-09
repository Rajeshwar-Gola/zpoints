import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { BarcodeDisplay } from '@/components/BarcodeDisplay';
import { BrandMark } from '@/components/BrandMark';
import { Screen } from '@/components/Screen';
import { colors, radius, shadows, spacing, typography } from '@/constants/theme';
import { useWallet } from '@/hooks/useWallet';

export default function BarcodeScreen() {
  const { data, isLoading, error } = useWallet();

  return (
    <Screen style={styles.screen}>
      <View style={styles.container}>
        <Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.closeButton}>
          <Ionicons name="close" size={24} color={colors.surfaceRaised} />
        </Pressable>

        <View style={styles.content}>
          <BrandMark size="large" inverse style={styles.brand} />
          <View style={styles.copy}>
            <Text style={styles.title}>One barcode</Text>
            <Text style={styles.subtitle}>Use this same zpoints barcode to earn and redeem at the counter.</Text>
          </View>
          {isLoading ? <ActivityIndicator color={colors.accent} /> : null}
          {error ? <Text style={styles.error}>Could not load barcode.</Text> : null}
          {data ? (
            <View style={styles.barcodeCard}>
              <BarcodeDisplay
                value={data.barcodeValue}
                displayValue={data.barcodeDisplayValue}
                height={120}
              />
              <Text style={styles.loyalty}>{data.loyaltyId}</Text>
            </View>
          ) : null}
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.primary,
  },
  container: {
    flex: 1,
    padding: spacing.lg,
  },
  closeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,253,248,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255,253,248,0.28)',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    gap: spacing.lg,
  },
  brand: {
    alignSelf: 'center',
  },
  copy: {
    alignItems: 'center',
    gap: spacing.sm,
  },
  title: {
    ...typography.pageTitle,
    color: colors.surfaceRaised,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.body,
    color: 'rgba(255,253,248,0.78)',
    textAlign: 'center',
  },
  barcodeCard: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    alignItems: 'center',
    gap: spacing.md,
    ...shadows.card,
  },
  loyalty: {
    color: colors.muted,
    fontWeight: '900',
    letterSpacing: 1,
  },
  error: {
    color: colors.accent,
    textAlign: 'center',
    fontWeight: '800',
  },
});
