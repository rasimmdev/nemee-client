import { colors } from "@/shared/constants/colors";
import { LinearGradient } from "expo-linear-gradient";
import { useId } from "react";
import { Dimensions, StyleSheet, useWindowDimensions, View } from "react-native";
import Svg, { Circle, Defs, Pattern, Rect } from "react-native-svg";

const GRID = 40;

export default function LoginScreenBackground() {
  const { width: winW, height: winH } = useWindowDimensions();
  const screen = Dimensions.get("screen");
  const width = Math.max(winW, screen.width, 1);
  const height = Math.max(winH, screen.height, 1);
  const patternId = `authDotGrid_${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <LinearGradient
        colors={[
          "rgba(0, 82, 255, 0.085)",
          "rgba(245, 245, 245, 0)",
          colors.background,
        ]}
        locations={[0, 0.38, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <Svg
        width={width}
        height={height}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      >
        <Defs>
          <Pattern
            id={patternId}
            x={0}
            y={0}
            width={GRID}
            height={GRID}
            patternUnits="userSpaceOnUse"
          >
            <Circle
              cx={GRID / 2}
              cy={GRID / 2}
              r={1.15}
              fill={colors.primary}
              fillOpacity={0.065}
            />
          </Pattern>
        </Defs>
        <Rect x={0} y={0} width={width} height={height} fill={`url(#${patternId})`} />
      </Svg>
    </View>
  );
}
