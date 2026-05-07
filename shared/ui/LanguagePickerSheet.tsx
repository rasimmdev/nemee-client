import { colors } from "@/shared/constants/colors";
import { LANGUAGES } from "@/shared/constants/languages";
import i18n, { setAppLanguage } from "@/shared/i18n";
import Text from "@/shared/ui/Text";
import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import * as Haptics from "expo-haptics";
import { useCallback, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import {
  Animated,
  Dimensions,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const WIN_H = Dimensions.get("window").height;
const SHEET_EDGE_INSET = 16;

type Props = {
  visible: boolean;
  onClose: () => void;
};

export default function LanguagePickerSheet({ visible, onClose }: Props) {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const translateY = useRef(new Animated.Value(WIN_H)).current;

  useEffect(() => {
    if (!visible) return;
    translateY.setValue(WIN_H);
    Animated.spring(translateY, {
      toValue: 0,
      useNativeDriver: true,
      tension: 68,
      friction: 12,
    }).start();
  }, [visible, translateY]);

  const dismiss = useCallback(() => {
    Animated.timing(translateY, {
      toValue: WIN_H,
      duration: 240,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) onClose();
    });
  }, [onClose, translateY]);

  const onSelect = useCallback(
    async (code: string) => {
      console.log("onSelect", code);
      void Haptics.selectionAsync();
      await setAppLanguage(code);
      dismiss();
    },
    [dismiss]
  );

  const langKey = (i18n.resolvedLanguage ?? i18n.language).split("-")[0];

  return (
    <Modal
      visible={visible}
      animationType="none"
      transparent
      onRequestClose={dismiss}
      statusBarTranslucent
    >
      <View style={styles.root}>
        <Pressable
          style={styles.backdropPressable}
          onPress={dismiss}
        >
          {Platform.OS === "ios" ? (
            <BlurView
              intensity={28}
              tint="dark"
              style={StyleSheet.absoluteFill}
            />
          ) : (
            <View
              style={[StyleSheet.absoluteFill, styles.backdropAndroid]}
            />
          )}
        </Pressable>

        <Animated.View
          style={[
            styles.sheet,
            {
              left: SHEET_EDGE_INSET,
              right: SHEET_EDGE_INSET,
              bottom: SHEET_EDGE_INSET + insets.bottom,
              paddingBottom: 20,
              transform: [{ translateY }],
            },
          ]}
        >
          <View style={styles.handleWrap}>
            <View style={styles.handle} />
          </View>

          <View style={styles.sheetHeader}>
            <View style={styles.sheetHeaderText}>
              <Text style={styles.title} weight="bold">
                {t("languagePicker.title")}
              </Text>
              <Text style={styles.subtitle} weight="regular">
                {t("languagePicker.subtitle")}
              </Text>
            </View>
            <Pressable
              onPress={dismiss}
              hitSlop={12}
              style={({ pressed }) => [
                styles.closeBtn,
                pressed && styles.closePressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel="Close"
            >
              <Ionicons name="close" size={26} color={colors.primary} />
            </Pressable>
          </View>

          <View style={styles.list}>
            {LANGUAGES.map((item) => {
              const selected = langKey === item.code;
              return (
                <Pressable
                  key={item.code}
                  onPress={() => onSelect(item.code)}
                  style={({ pressed }) => [
                    styles.row,
                    selected && styles.rowSelected,
                    pressed && !selected && styles.rowPressed,
                  ]}
                >
                  <View style={styles.flagWrap}>
                    <Text style={styles.flagEmoji}>{item.flag}</Text>
                  </View>
                  <View style={styles.rowLabels}>
                    <Text style={styles.rowPrimary} weight="medium">
                      {item.label}
                    </Text>
                    <Text style={styles.rowSecondary} weight="regular">
                      {item.native}
                    </Text>
                  </View>
                  {selected ? (
                    <Ionicons
                      name="checkmark-circle"
                      size={26}
                      color={colors.secondary}
                    />
                  ) : (
                    <View style={styles.checkPlaceholder} />
                  )}
                </Pressable>
              );
            })}
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  backdropPressable: {
    ...StyleSheet.absoluteFillObject,
  },
  backdropAndroid: {
    backgroundColor: "rgba(0, 0, 0, 0.45)",
  },
  sheet: {
    position: "absolute",
    backgroundColor: "#F2F2F7",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    paddingHorizontal: 22,
    paddingTop: 6,
  },
  handleWrap: {
    alignItems: "center",
    marginBottom: 16,
  },
  handle: {
    width: 40,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#C7C7CC",
  },
  sheetHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  sheetHeaderText: {
    flex: 1,
    paddingRight: 12,
  },
  title: {
    fontSize: 22,
    color: colors.primary,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 20,
    color: "#8E8E93",
  },
  closeBtn: {
    padding: 4,
  },
  closePressed: {
    opacity: 0.55,
  },
  list: {
    gap: 10,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 16,
    backgroundColor: "transparent",
  },
  rowSelected: {
    backgroundColor: "rgba(0, 82, 255, 0.12)",
  },
  rowPressed: {
    opacity: 0.85,
  },
  flagWrap: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#E5E5EA",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  flagEmoji: {
    fontSize: 24,
  },
  rowLabels: {
    flex: 1,
  },
  rowPrimary: {
    fontSize: 17,
    color: colors.primary,
  },
  rowSecondary: {
    fontSize: 14,
    marginTop: 2,
    color: "#8E8E93",
  },
  checkPlaceholder: {
    width: 26,
    height: 26,
  },
});
