import { colors } from "@/shared/constants/colors";
import { TOTAL_REGISTER_STEPS } from "@/shared/registration/constants";
import { StyleSheet, View } from "react-native";

type Props = {
  currentStep: number;
};

export default function RegistrationProgress({ currentStep }: Props) {
  return (
    <View style={styles.track}>
      {Array.from({ length: TOTAL_REGISTER_STEPS }).map((_, i) => (
        <View
          key={i}
          style={[
            styles.segment,
            i <= currentStep ? styles.segmentActive : styles.segmentIdle,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: "row",
    gap: 6,
    marginBottom: 20,
    paddingHorizontal: 2,
  },
  segment: {
    flex: 1,
    height: 4,
    borderRadius: 2,
  },
  segmentActive: {
    backgroundColor: colors.secondary,
  },
  segmentIdle: {
    backgroundColor: colors.tertiary,
  },
});
