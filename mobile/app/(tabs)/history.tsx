import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { PageHeader } from '@/components/PageHeader';
import { Screen } from '@/components/Screen';
import { colors, radius, shadows, spacing } from '@/constants/theme';
import { useWalletTransactions } from '@/hooks/useWallet';
import type { WalletTransaction } from '@/types/api';

export default function HistoryScreen() {
  const { data = [], isLoading, error } = useWalletTransactions();

  return (
    <Screen>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.header}>
            <PageHeader
              eyebrow="Ledger history"
              title="History"
              subtitle="Earns, holds, releases, and redemptions from connected venues."
            />
            {isLoading ? <ActivityIndicator color={colors.primary} /> : null}
            {error ? <Text style={styles.error}>Could not load history.</Text> : null}
          </View>
        }
        renderItem={({ item }) => <TransactionRow item={item} />}
      />
    </Screen>
  );
}

function TransactionRow({ item }: { item: WalletTransaction }) {
  const isPositive = item.points >= 0;

  return (
    <View style={styles.row}>
      <View style={styles.rowMeta}>
        <Text style={styles.venue}>{item.venueName}</Text>
        <Text style={styles.date}>{formatDate(item.occurredAt)} - {formatType(item.type)}</Text>
      </View>
      <View style={styles.amounts}>
        <Text style={[styles.points, isPositive ? styles.positive : styles.negative]}>
          {isPositive ? '+' : ''}{item.points.toLocaleString()}
        </Text>
        <Text style={styles.money}>{formatMoney(item.amountCents)}</Text>
      </View>
    </View>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en-AU', {
    day: 'numeric',
    month: 'short',
  }).format(new Date(value));
}

function formatMoney(cents: number) {
  const sign = cents < 0 ? '-' : '';
  return sign + new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
  }).format(Math.abs(cents) / 100);
}

function formatType(value: WalletTransaction['type']) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

const styles = StyleSheet.create({
  list: {
    padding: spacing.lg,
    gap: spacing.md,
    paddingBottom: spacing.xl,
  },
  header: {
    gap: spacing.md,
  },
  row: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    ...shadows.subtle,
  },
  rowMeta: {
    flex: 1,
    gap: 3,
  },
  venue: {
    color: colors.text,
    fontWeight: '900',
    fontSize: 16,
  },
  date: {
    color: colors.muted,
    fontSize: 13,
  },
  amounts: {
    alignItems: 'flex-end',
  },
  points: {
    fontWeight: '900',
    fontSize: 16,
  },
  positive: {
    color: colors.success,
  },
  negative: {
    color: colors.danger,
  },
  money: {
    color: colors.muted,
    fontSize: 12,
  },
  error: {
    color: colors.danger,
    fontWeight: '700',
  },
});
