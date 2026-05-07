import { colors } from "@/shared/constants/colors";
import { Icon } from "@/shared/ui/Icon";
import LanguagePickerSheet from "@/shared/ui/LanguagePickerSheet";
import Text from "@/shared/ui/Text";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

export default function Header() {
  const [languageOpen, setLanguageOpen] = useState(false);

  return (
    <>
      <View style={styles.container}>
        <View style={styles.side} />
        <Text style={styles.title} weight="bold">
          nemee.
        </Text>
        <View style={[styles.side, styles.sideRight]}>
          <Pressable
            onPress={() => setLanguageOpen(true)}
            style={({ pressed }) => [pressed && styles.iconPressed]}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Language"
          >
            <Icon name="globe" color={colors.secondary} size={28} />
          </Pressable>
        </View>
      </View>

      <LanguagePickerSheet
        visible={languageOpen}
        onClose={() => setLanguageOpen(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  side: {
    width: 44,
  },
  sideRight: {
    alignItems: "flex-end",
  },
  title: {
    flex: 1,
    fontSize: 24,
    textAlign: "center",
    color: colors.primary,
  },
  iconPressed: {
    opacity: 0.6,
  },
});
