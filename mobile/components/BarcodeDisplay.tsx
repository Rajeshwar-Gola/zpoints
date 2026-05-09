import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '@/constants/theme';

const MODULE = 2.2;

function getBarWidths(value: string): number[] {
  const seq: number[] = [];

  seq.push(1, 1, 2, 1);

  for (const ch of value) {
    if (ch === ' ') continue;
    const c = ch.charCodeAt(0);
    seq.push(
      (c % 3) + 1,
      ((c >> 1) % 2) + 1,
      ((c >> 3) % 3) + 1,
      ((c >> 5) % 2) + 1,
      ((c >> 2) % 3) + 1,
    );
  }

  seq.push(2, 1, 2, 1, 2);

  return seq;
}

type Props = {
  value: string;
  displayValue?: string;
  height?: number;
};

export function BarcodeDisplay({ value, displayValue, height = 96 }: Props) {
  const bars = useMemo(() => getBarWidths(value), [value]);

  return (
    <View style={styles.wrapper}>
      <View style={[styles.barcodeRow, { height }]}>
        <View style={{ width: MODULE * 6, height, backgroundColor: colors.barcodeBackground }} />

        {bars.map((w, i) => (
          <View
            key={i}
            style={{
              width: w * MODULE,
              height,
              backgroundColor: i % 2 === 0 ? colors.barcode : colors.barcodeBackground,
            }}
          />
        ))}

        <View style={{ width: MODULE * 6, height, backgroundColor: colors.barcodeBackground }} />
      </View>

      {(displayValue ?? value) ? <Text style={styles.number}>{displayValue ?? value}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    backgroundColor: colors.barcodeBackground,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  barcodeRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    backgroundColor: colors.barcodeBackground,
  },
  number: {
    marginTop: spacing.sm,
    fontFamily: 'monospace' as const,
    fontSize: 13,
    letterSpacing: 2,
    color: colors.text,
  },
});
