import Text from "@/shared/ui/Text";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";

type Props = {
  messageKey?: string;
};

export default function FieldError({ messageKey }: Props) {
  const { t } = useTranslation();
  if (!messageKey) return null;
  return (
    <View style={styles.wrap}>
      <Text style={styles.text} weight="medium">
        {t(`registerWizard.errors.${messageKey}`)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginTop: 6,
  },
  text: {
    fontSize: 12,
    color: "#C62828",
  },
});
