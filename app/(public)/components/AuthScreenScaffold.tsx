import { colors } from "@/shared/constants/colors";
import { Icon } from "@/shared/ui/Icon";
import ScreenLayout from "@/shared/ui/ScreenLayout";
import Text from "@/shared/ui/Text";
import { router } from "expo-router";
import LoginScreenBackground from "../LoginScreenBackground";
import { ReactNode } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  View,
} from "react-native";

export const authStyles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  bgLayer: {
    zIndex: 0,
  },
  screenLayer: {
    flex: 1,
    zIndex: 1,
    backgroundColor: "transparent",
  },
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  backBtn: {
    paddingVertical: 8,
    paddingRight: 12,
  },
  backPressed: {
    opacity: 0.6,
  },
  body: {
    flex: 1,
  },
  eyebrow: {
    color: colors.secondary,
    letterSpacing: 2.5,
    textTransform: "uppercase",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 10,
  },
  titleContainer: {
    marginBottom: 30,
    flexDirection: "row",
    flexWrap: "nowrap",
    gap: 8,
    alignItems: "baseline",
    justifyContent: "center",
    alignSelf: "stretch",
  },
  title: {
    fontSize: 32,
    lineHeight: 40,
    color: colors.primary,
  },
  titleAccent: {
    color: colors.secondary,
    fontSize: 34,
    lineHeight: 40,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.quaternary,
    textAlign: "center",
    marginBottom: 24,
    paddingHorizontal: 8,
  },
  fields: {
    gap: 20,
    marginBottom: 28,
  },
  label: {
    fontSize: 12,
    color: colors.quaternary,
    marginBottom: 8,
    textTransform: "uppercase",
  },
  input: {
    height: 52,
    borderRadius: 32,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: colors.tertiary,
    fontSize: 16,
    color: colors.primary,
    fontFamily: "Manrope-Regular",
  },
  footer: {
    marginTop: "auto",
    marginBottom: 20,
    alignSelf: "stretch",
    gap: 20,
  },
  submit: {
    alignSelf: "stretch",
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  dividerLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.tertiary,
  },
  dividerText: {
    fontSize: 12,
    color: colors.quaternary,
    textAlign: "center",
    paddingHorizontal: 4,
  },
  oauthRow: {
    flexDirection: "row",
    gap: 16,
    alignSelf: "center",
    justifyContent: "center",
  },
  oauthButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: colors.tertiary,
  },
  oauthPressed: {
    opacity: 0.7,
  },
  textLink: {
    color: colors.secondary,
    fontSize: 12,
    textAlign: "center",
    marginTop: 4,
  },
  textLinkRight: {
    color: colors.secondary,
    fontSize: 12,
    textAlign: "right",
    marginBottom: 20,
  },
});

type Props = {
  backLabel: string;
  eyebrow: string;
  title: string;
  titleAccent: string;
  children: ReactNode;
  footer?: ReactNode;
};

export default function AuthScreenScaffold({
  backLabel,
  eyebrow,
  title,
  titleAccent,
  children,
  footer,
}: Props) {
  return (
    <View style={authStyles.root}>
      <View
        style={[StyleSheet.absoluteFill, authStyles.bgLayer]}
        pointerEvents="none"
      >
        <LoginScreenBackground />
      </View>
      <ScreenLayout style={authStyles.screenLayer}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={authStyles.flex}
        >
          <View style={authStyles.header}>
            <Pressable
              onPress={() => router.back()}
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

          <View style={authStyles.body}>
            <Text style={authStyles.eyebrow} weight="regular">
              {eyebrow}
            </Text>
            <View style={authStyles.titleContainer}>
              <Text style={authStyles.title} weight="bold" numberOfLines={1}>
                {title}
              </Text>
              <Text
                style={authStyles.titleAccent}
                weight="semiBoldItalic"
                numberOfLines={1}
              >
                {titleAccent}
              </Text>
            </View>
            {children}
            {footer ? <View style={authStyles.footer}>{footer}</View> : null}
          </View>
        </KeyboardAvoidingView>
      </ScreenLayout>
    </View>
  );
}
