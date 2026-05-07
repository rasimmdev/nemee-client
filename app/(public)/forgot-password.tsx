import { colors } from "@/shared/constants/colors";
import Button from "@/shared/ui/Button";
import Text from "@/shared/ui/Text";
import { router } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { TextInput, View } from "react-native";
import AuthScreenScaffold, { authStyles } from "./components/AuthScreenScaffold";

export default function ForgotPassword() {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");

  return (
    <AuthScreenScaffold
      backLabel={t("passwordReset.back")}
      eyebrow={t("passwordReset.eyebrow")}
      title={t("passwordReset.title")}
      titleAccent={t("passwordReset.titleAccent")}
      footer={
        <Button
          variant="primary"
          style={authStyles.submit}
          onPress={() => {}}
        >
          {t("passwordReset.submit")}
        </Button>
      }
    >
      <Text style={authStyles.subtitle} weight="regular">
        {t("passwordReset.subtitle")}
      </Text>
      <View style={authStyles.fields}>
        <View>
          <Text style={authStyles.label} weight="medium">
            {t("passwordReset.email")}
          </Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder={t("passwordReset.emailPlaceholder")}
            placeholderTextColor={colors.quaternary}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            style={authStyles.input}
          />
        </View>
      </View>
      <Text
        style={authStyles.textLink}
        onPress={() => router.push("/login")}
        weight="regular"
      >
        {t("passwordReset.backToSignIn")}
      </Text>
    </AuthScreenScaffold>
  );
}
