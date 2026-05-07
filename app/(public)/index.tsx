import { colors } from "@/shared/constants/colors";
import Button from "@/shared/ui/Button";
import ScreenLayout from "@/shared/ui/ScreenLayout";
import Text from "@/shared/ui/Text";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import Header from "./components/Header";
import HeroCarousel from "./components/Hero";


export default function Index() {
  const { t } = useTranslation();
  return (
    <View style={styles.container}>
      <HeroCarousel />

      <ScreenLayout style={styles.content}>
        <Header />
        <View>
          <Text style={styles.eyebrow} weight="regular">{t("home.eyebrow")}</Text>
          <View style={styles.headline}>
            <Text style={styles.headlineText} weight="semiBold">{t("home.headlinePrefix")}</Text>
            <Text style={[styles.headlineText, styles.headlineAccent]} weight="semiBoldItalic">{t("home.headlineAccent")}</Text>
          </View>
          <View style={styles.buttons}>
            <Button
              variant="primary"
              style={styles.button}
              onPress={() => router.push("/login")}
            >
              {t("home.logIn")}
            </Button>
            <Button
              variant="secondary"
              style={styles.button}
              onPress={() => router.push("/register")}
            >
              {t("home.signUp")}
            </Button>
          </View>
          <Text style={styles.poweredBy} weight="regular">{t("home.poweredBy")}</Text>
        </View>

      </ScreenLayout>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F2F2",
  },
  content: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: 16,
    height: "100%",
  },
  eyebrow: {
    color: colors.secondary,
    letterSpacing: 2.5,
    textTransform: "uppercase",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 30,
  },
  headline: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "baseline",
    gap: 10,
    marginBottom: 40,
  },
  headlineText: {
    fontSize: 40,
    lineHeight: 40,
    color: colors.primary,
    textAlign: "center",
  },
  headlineAccent: {
    color: colors.secondary,
  },
  buttons: {
    gap: 12,
    alignSelf: "stretch",
  },
  button: {
    alignSelf: "stretch",
  },
  poweredBy: {
    color: colors.primary,
    fontSize: 12,
    textAlign: "center",
    marginTop: 20,
  },
});