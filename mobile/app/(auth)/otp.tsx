import { zodResolver } from '@hookform/resolvers/zod';
import { router, useLocalSearchParams } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { Alert, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { AppButton } from '@/components/AppButton';
import { AppInput } from '@/components/AppInput';
import { BrandMark } from '@/components/BrandMark';
import { PageHeader } from '@/components/PageHeader';
import { Screen } from '@/components/Screen';
import { colors, radius, shadows, spacing } from '@/constants/theme';
import { useAuth } from '@/hooks/useAuth';
import { OtpCodeFormValues, otpCodeSchema } from '@/utils/validators';

export default function OtpScreen() {
  const { verifyOtp } = useAuth();
  const params = useLocalSearchParams<{ challengeId?: string; destination?: string }>();
  const challengeId = params.challengeId ?? '';
  const destination = params.destination ?? '';

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OtpCodeFormValues>({
    resolver: zodResolver(otpCodeSchema),
    defaultValues: {
      code: '',
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await verifyOtp(challengeId, values.code);
      router.replace('/wallet');
    } catch (error) {
      Alert.alert('Verification failed', error instanceof Error ? error.message : 'Try again');
    }
  });

  return (
    <Screen>
      <View style={styles.container}>
        <Animated.View entering={FadeInDown.duration(450)} style={styles.header}>
          <BrandMark showWordmark inverse />
          <PageHeader title="Enter code" subtitle={'Sent to ' + (destination || 'your email') + '.'} />
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(120).duration(450)} style={styles.formCard}>
          <Controller
            control={control}
            name="code"
            render={({ field }) => (
              <AppInput
                label="Code"
                placeholder="123456"
                keyboardType="number-pad"
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                error={errors.code?.message}
              />
            )}
          />

          <AppButton title="Verify" onPress={onSubmit} loading={isSubmitting} disabled={!challengeId} icon="checkmark-circle-outline" />
          <AppButton title="Use another email" onPress={() => router.back()} variant="secondary" icon="arrow-back-outline" />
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
