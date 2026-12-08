import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, radius, sizes, spacing, type } from '../theme/theme';

type ShareButtonProps = {
  onPress: () => void;
  disabled?: boolean;
  busy?: boolean;
};

export function ShareButton({ onPress, disabled = false, busy = false }: ShareButtonProps) {
  const isDisabled = disabled || busy;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel="Compartilhar"
      accessibilityState={{ disabled: isDisabled, busy }}
      testID="share-button"
      style={({ pressed }) => [
        styles.button,
        pressed && !isDisabled && styles.pressed,
        isDisabled && styles.disabled,
      ]}
    >
      <Text style={styles.label}>{busy ? 'Compartilhando…' : 'Compartilhar'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'stretch',
    minHeight: sizes.minTouchTarget,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radius.button,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.5,
  },
  label: {
    ...type.button,
    color: colors.onBackground,
  },
});
