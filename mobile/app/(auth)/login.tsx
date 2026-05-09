import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { Alert, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { AppButton } from '@/components/AppButton';
import { AppInput } from '@/components/AppInput';
import { BrandMark } from '@/components/BrandMark';
import { PageHeader } from '@/components/PageHeader';
import { Screen } from '@/components/Screen';
import { brand, colors, radius, shadows, spacing } from '@/constants/theme';
import { useAuth } from '@/hooks/useAuth';
import { OtpDestinationFormValues, otpDestinationSchema } from '@/utils/validators';

export default function LoginScreen() {
  const { requestOtp } = useAuth();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OtpDestinationFormValues>({
    resolver: zodResolver(otpDestinationSchema),
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      const challenge = await requestOtp(values.email);
      router.push({
        pathname: '/otp',
        params: {
          challengeId: challenge.challengeId,
          destination: challenge.destination,
        },
      });
    } catch (error) {
      Alert.alert('Login failed', error instanceof Error ? error.message : 'Try again');
    }
  });

  return (
    <Screen>
      <View style={styles.container}>
        <Animated.View entering={FadeInDown.duration(450)} style={styles.header}>
          <BrandMark size="large" showWordmark inverse />
          <PageHeader title={brand.positioning} subtitle="Sign in to see your spending power, barcode, and nearby venues." />
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(120).duration(450)} style={styles.formCard}>
          <Controller
            control={control}
            name="email"
            render={({ field }) => (
              <AppInput
                label="Email"
                placeholder="you@example.com"
                keyboardType="email-address"
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                error={errors.email?.message}
              />
            )}
          />

          <AppButton title="Send code" onPress={onSubmit} loading={isSubmitting} icon="mail-outline" />
        </Animated.View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
    justifyContent: 'center',
    gap: spacing.xl,
  },
  header: {
    gap: spacing.lg,
  },
  formCard: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.md,
    ...shadows.card,
  },
});
