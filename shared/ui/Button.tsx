import { colors } from "@/shared/constants/colors";
import Text from "@/shared/ui/Text";
import {
    Pressable,
    StyleProp,
    StyleSheet,
    TextStyle,
    ViewStyle,
} from "react-native";

type Variant = "primary" | "secondary" | "ghost";

type ButtonProps = {
  children: React.ReactNode;
  onPress?: () => void;
  variant?: Variant;
  disabled?: boolean;
  /** Layout of the pressable (не влияет на шрифт подписи). */
  style?: StyleProp<ViewStyle>;
  /** Стиль текста: fontSize, letterSpacing и т.д. */
  textStyle?: StyleProp<TextStyle>;
};

const variants = {
  primary: {
    backgroundColor: colors.secondary,
    textColor: "#fff",
  },
  secondary: {
    backgroundColor: "#fff",
    textColor: colors.primary,
  },
  ghost: {
    backgroundColor: "transparent",
    textColor: colors.primary,
  },
} as const;

export default function Button({
  children,
  onPress,
  variant = "primary",
  disabled = false,
  style,
  textStyle,
}: ButtonProps) {
  const v = variants[variant];

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: v.backgroundColor },
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      <Text
        weight="bold"
        style={[styles.label, { color: v.textColor }, textStyle]}
      >
        {children}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 56,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  label: {
    fontSize: 16,
  },
  pressed: {
    opacity: 0.75,
  },
  disabled: {
    opacity: 0.4,
  },
});