import { fonts, FontWeight } from "@/shared/theme/fonts";
import { Text as RNText, TextProps } from "react-native";

type Props = TextProps & {
  weight?: FontWeight;
};

export default function Text({
  weight = "regular",
  style,
  ...props
}: Props) {
  return (
    <RNText
      {...props}
      style={[
        {
          fontFamily: fonts[weight],
        },
        style,
      ]}
    />
  );
}