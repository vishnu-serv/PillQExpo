// src/constants/fonts.ts
export const fontFamilyType = {
  black: "NunitoBlack",
  blackItalic: "NunitoBlackItalic",
  bold: "NunitoBold",
  boldItalic: "NunitoBoldItalic",
  extraBold: "NunitoExtraBold",
  extraBoldItalic: "NunitoExtraBoldItalic",
  extraLight: "NunitoExtraLight",
  extraLightItalic: "NunitoExtraLightItalic",
  italic: "NunitoItalic",
  light: "NunitoLight",
  lightItalic: "NunitoLightItalic",
  medium: "NunitoMedium",
  mediumItalic: "NunitoMediumItalic",
  regular: "NunitoRegular",
  semiBold: "NunitoSemiBold",
  semiBoldItalic: "NunitoSemiBoldItalic",
  icoMoon: "IcoMoon",
} as const;

export const customFontsToLoad = {
  NunitoBlack: require("../assets/fonts/Nunito-Black.ttf"),
  NunitoBlackItalic: require("../assets/fonts/Nunito-BlackItalic.ttf"),
  NunitoBold: require("../assets/fonts/Nunito-Bold.ttf"),
  NunitoBoldItalic: require("../assets/fonts/Nunito-BoldItalic.ttf"),
  NunitoExtraBold: require("../assets/fonts/Nunito-ExtraBold.ttf"),
  NunitoExtraBoldItalic: require("../assets/fonts/Nunito-ExtraBoldItalic.ttf"),
  NunitoExtraLight: require("../assets/fonts/Nunito-ExtraLight.ttf"),
  NunitoExtraLightItalic: require("../assets/fonts/Nunito-ExtraBoldItalic.ttf"),
  NunitoItalic: require("../assets/fonts/Nunito-Italic.ttf"),
  NunitoLight: require("../assets/fonts/Nunito-Light.ttf"),
  NunitoLightItalic: require("../assets/fonts/Nunito-LightItalic.ttf"),
  NunitoMedium: require("../assets/fonts/Nunito-Medium.ttf"),
  NunitoMediumItalic: require("../assets/fonts/Nunito-MediumItalic.ttf"),
  NunitoRegular: require("../assets/fonts/Nunito-Regular.ttf"),
  NunitoSemiBold: require("../assets/fonts/Nunito-SemiBold.ttf"),
  NunitoSemiBoldItalic: require("../assets/fonts/Nunito-SemiBoldItalic.ttf"),

  // IcoMoon - Icon
  IcoMoon: require("../assets/fonts/PillQ-Icon.ttf"),
};
