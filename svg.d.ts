import type { FC } from "react";
import type { SvgProps } from "react-native-svg";

declare module "*.svg" {
  const ReactComponent: FC<SvgProps>;
  export default ReactComponent;
}
