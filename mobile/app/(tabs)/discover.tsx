import { router } from 'expo-router';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { PageHeader } from '@/components/PageHeader';
import { Screen } from '@/components/Screen';
import { VenueCard } from '@/components/VenueCard';
import { colors, spacing } from '@/constants/theme';
import { useDiscover } from '@/hooks/useDiscover';
import type { Venue } from '@/types/api';

export default function DiscoverScreen() {
  const { data = [], isLoading, error } = useDiscover();

  const openRedeem = (venue: Venue) => {
    router.push({
      pathname: '/redeem/amount',
      params: { venueId: venue.id },
    });
  };

  return (
    <Screen>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.header}>
            <PageHeader
              eyebrow="Nearby value"
              title="Discover"
              subtitle="Melbourne venues where your zpoints wallet is worth more."
            />
            {isLoading ? <ActivityIndicator color={colors.primary} /> : null}
            {error ? <Text style={styles.error}>Could not load venues.</Text> : null}
          </View>
        }
        renderItem={({ item }) => <VenueCard venue={item} onPress={() => openRedeem(item)} />}
      />
    </Screen>
  );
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
  error: {
    color: colors.danger,
    fontWeight: '700',
  },
});
