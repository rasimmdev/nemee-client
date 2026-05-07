import { colors } from "@/shared/constants/colors";
import Button from "@/shared/ui/Button";
import { Icon } from "@/shared/ui/Icon";
import Text from "@/shared/ui/Text";
import { router } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, TextInput, View } from "react-native";
import AuthScreenScaffold, { authStyles } from "./components/AuthScreenScaffold";

export default function Login() {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <AuthScreenScaffold
      backLabel={t("login.back")}
      eyebrow={t("login.eyebrow")}
      title={t("login.title")}
      titleAccent={t("login.titleAccent")}
      footer={
        <>
          <Button
            variant="primary"
            style={authStyles.submit}
            onPress={() => router.back()}
          >
            {t("login.submit")}
          </Button>

          <View style={authStyles.dividerRow}>
            <View style={authStyles.dividerLine} />
            <Text style={authStyles.dividerText} weight="medium">
              {t("login.or")}
            </Text>
            <View style={authStyles.dividerLine} />
          </View>

          <View style={authStyles.oauthRow}>
            <Pressable
              onPress={() => {}}
              style={({ pressed }) => [
                authStyles.oauthButton,
                pressed && authStyles.oauthPressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel={t("login.continueWithGoogle")}
            >
              <Icon name="google" size={22} />
            </Pressable>
            <Pressable
              onPress={() => {}}
              style={({ pressed }) => [
                authStyles.oauthButton,
                pressed && authStyles.oauthPressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel={t("login.continueWithApple")}
            >
              <Icon name="apple" size={24} color={colors.primary} />
            </Pressable>
          </View>
        </>
      }
    >
      <View style={authStyles.fields}>
        <View>
          <Text style={authStyles.label} weight="medium">
            {t("login.email")}
          </Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder={t("login.emailPlaceholder")}
            placeholderTextColor={colors.quaternary}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            style={authStyles.input}
          />
        </View>
        <View>
          <Text style={authStyles.label} weight="medium">
            {t("login.password")}
          </Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder={t("login.passwordPlaceholder")}
            placeholderTextColor={colors.quaternary}
            secureTextEntry
            style={authStyles.input}
          />
        </View>
      </View>
      <Text
        style={authStyles.textLinkRight}
        onPress={() => router.push("/forgot-password")}
        weight="regular"
      >
        {t("login.forgotPassword")}
      </Text>
    </AuthScreenScaffold>
  );
}
