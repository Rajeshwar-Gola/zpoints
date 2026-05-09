import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { AppButton } from '@/components/AppButton';
import { BrandMark } from '@/components/BrandMark';
import { PageHeader } from '@/components/PageHeader';
import { Screen } from '@/components/Screen';
import { colors, radius, shadows, spacing } from '@/constants/theme';
import { useAuth } from '@/hooks/useAuth';
import { useWallet } from '@/hooks/useWallet';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { data } = useWallet();
  const initials = user?.name
    ? user.name
        .split(' ')
        .map((word) => word[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : 'zp';

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <PageHeader
          eyebrow="Member profile"
          title="Profile"
          subtitle="Your permanent barcode, preferences, and local network settings."
          right={
            <Pressable accessibilityRole="button" style={styles.iconButton}>
              <Ionicons name="settings-outline" size={22} color={colors.text} />
            </Pressable>
          }
        />

        <Animated.View entering={FadeInDown.duration(350)} style={styles.profileCard}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{user?.name}</Text>
            <Text style={styles.profileEmail}>{user?.email}</Text>
          </View>
        </Animated.View>

        {data ? (
          <Animated.View entering={FadeInDown.delay(80).duration(350)} style={styles.tierCard}>
            <View style={styles.tierRow}>
              <BrandMark showWordmark inverse />
              <Text style={styles.loyalty}>{data.loyaltyId}</Text>
            </View>
            <Text style={styles.tierText}>{data.availablePoints.toLocaleString()} points available</Text>
          </Animated.View>
        ) : null}

        <Animated.View entering={FadeInDown.delay(160).duration(350)} style={styles.menuCard}>
          <MenuItem icon="barcode-outline" label="Barcode and loyalty ID" />
          <MenuItem icon="restaurant-outline" label="Venue preferences" />
          <MenuItem icon="notifications-outline" label="Notifications" />
          <MenuItem icon="help-circle-outline" label="Help and support" />
        </Animated.View>

        <AppButton title="Log out" onPress={logout} icon="log-out-outline" variant="secondary" />
      </ScrollView>
    </Screen>
  );
}

function MenuItem({
  icon,
  label,
}: {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string;
}) {
  return (
    <Pressable accessibilityRole="button" style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}>
      <View style={styles.menuIconWrap}>
        <Ionicons name={icon} size={18} color={colors.primary} />
      </View>
      <Text style={styles.menuLabel}>{label}</Text>
      <Ionicons name="chevron-forward" size={16} color={colors.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  scroll: {
    padding: spacing.lg,
    gap: spacing.md,
    paddingBottom: spacing.xl,
  },
  iconButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.surfaceRaised,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  profileCard: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    ...shadows.subtle,
  },
  avatarCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 24,
    fontWeight: '900',
    color: colors.surfaceRaised,
  },
  profileInfo: {
    flex: 1,
    gap: spacing.xs,
  },
  profileName: {
    fontSize: 22,
    fontWeight: '900',
    color: colors.text,
  },
  profileEmail: {
    color: colors.muted,
  },
  tierCard: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
    ...shadows.subtle,
  },
  tierRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  loyalty: {
    color: colors.muted,
    fontWeight: '800',
  },
  tierText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '800',
  },
  menuCard: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    ...shadows.subtle,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
    gap: spacing.md,
  },
  menuItemPressed: {
    backgroundColor: colors.surfaceMuted,
  },
  menuIconWrap: {
    width: 34,
    height: 34,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
});
