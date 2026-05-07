import { colors } from "@/shared/constants/colors";
import { Icon } from "@/shared/ui/Icon";
import ScreenLayout from "@/shared/ui/ScreenLayout";
import Text from "@/shared/ui/Text";
import LoginScreenBackground from "../../LoginScreenBackground";
import { ReactNode } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import Animated, {
  FadeIn,
  FadeOut,
  SlideInLeft,
  SlideInRight,
} from "react-native-reanimated";
import { authStyles } from "../AuthScreenScaffold";
import RegistrationProgress from "./RegistrationProgress";

export type RegisterMotionDirection = 1 | -1;

type Props = {
  backLabel: string;
  onBack: () => void;
  stepIndex: number;
  /** 1 = forward, -1 = back — drives slide direction. */
  motionDirection: RegisterMotionDirection;
  /** Increment on each step change; 0 = first paint (fade only). */
  motionSequence: number;
  eyebrow: string;
  title: string;
  titleAccent: string;
  children: ReactNode;
  footer: ReactNode;
};

export default function RegisterShell({
  backLabel,
  onBack,
  stepIndex,
  motionDirection,
  motionSequence,
  eyebrow,
  title,
  titleAccent,
  children,
  footer,
}: Props) {
  const entering =
    motionSequence === 0
      ? FadeIn.duration(340)
      : motionDirection === 1
        ? SlideInRight.springify().damping(18).stiffness(210).mass(0.85)
        : SlideInLeft.springify().damping(18).stiffness(210).mass(0.85);

  return (
    <View style={authStyles.root}>
      <View style={[StyleSheet.absoluteFill, authStyles.bgLayer]} pointerEvents="none">
        <LoginScreenBackground />
      </View>
      <ScreenLayout style={authStyles.screenLayer}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={authStyles.flex}
        >
          <View style={authStyles.header}>
            <Pressable
              onPress={onBack}
              style={({ pressed }) => [
                authStyles.backBtn,
                pressed && authStyles.backPressed,
              ]}
              hitSlop={12}
              accessibilityRole="button"
              accessibilityLabel={backLabel}
            >
              <Icon name="arrowLeft" size={24} color={colors.primary} />
            </Pressable>
          </View>

          <RegistrationProgress currentStep={stepIndex} />

          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <Animated.View
              key={stepIndex}
              entering={entering}
              exiting={FadeOut.duration(180)}
              style={styles.motion}
            >
              <Text style={authStyles.eyebrow} weight="regular">
                {eyebrow}
              </Text>
              <View style={authStyles.titleContainer}>
                <Text style={authStyles.title} weight="bold" numberOfLines={2}>
                  {title}
                </Text>
                <Text
                  style={authStyles.titleAccent}
                  weight="semiBoldItalic"
                  numberOfLines={2}
                >
                  {titleAccent}
                </Text>
              </View>
              {children}
            </Animated.View>
          </ScrollView>

          <View style={authStyles.footer}>{footer}</View>
        </KeyboardAvoidingView>
      </ScreenLayout>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 16,
    flexGrow: 1,
  },
  motion: {
    overflow: "visible",
  },
});
