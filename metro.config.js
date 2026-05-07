const { getDefaultConfig } = require("expo/metro-config");

/** @type {import('expo/metro-config').ExpoMetroConfig} */
const config = getDefaultConfig(__dirname);

const { resolver } = config;

// SVG as components (react-native-svg-transformer), not numeric asset requires.
// Use the /expo entry so the upstream transformer is @expo/metro-config/babel-transformer.
config.transformer = {
  ...config.transformer,
  babelTransformerPath: require.resolve("react-native-svg-transformer/expo"),
};

config.resolver = {
  ...resolver,
  assetExts: resolver.assetExts.filter((ext) => ext !== "svg"),
  sourceExts: resolver.sourceExts.includes("svg")
    ? resolver.sourceExts
    : [...resolver.sourceExts, "svg"],
};

module.exports = config;
