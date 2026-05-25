import { moderateScale } from "@styles/index";
import { StyleSheet } from "react-native";

const BaseColor = {
  primary: "#00A8A8",
  primaryLight: "#00A8A81A",
  primaryDark: "#008787",
  primaryBackground: "#DFF1F2",
  background: "#F8F9FA",
  disabledInputBackground: "#E8E8E8",
  skeletonHighlight: "#F2F8FC",
  skeletonBackground: "#E1E9EE",

  text: "#333333",
  textSecondary: "#7E8183",
  textLight: "#9FA2A4",
  textRed: "#D11B17",
  textGreen: "#09AD56",
  textGray: "#9FA2A4",

  lightGreen: "#BDF2D3",
  lightRed: "#FCC1C0",
  lightGray: "#D5D7D8",
  error: "#D11B17",
  errorBackground: "#FFEAEA",

  toastSuccess: "#267347",
  toastInfo: "#2D5E96",
  toastWarning: "#E09632",
  toastError: "#C43B38",

  dividerLineColor: "#E4E4E4",
  //WHITE VARIATIONS
  white: "#ffffff",
  white90: "#ffffff90",
  white80: "#ffffff80",
  white70: "#ffffff70",
  white60: "#ffffff60",
  white50: "#ffffff50",
  white40: "#ffffff40",
  white30: "#ffffff30",
  white20: "#ffffff20",
  white10: "#ffffff10",

  //BLACK VARIATIONS
  black: "#000000",
  black90: "#00000090",
  black80: "#00000080",
  black70: "#00000070",
  black60: "#00000060",
  black50: "#00000050",
  black40: "#00000040",
  black30: "#00000030",
  black20: "#00000020",
  black10: "#00000010",

  transparent: "#00000000",
};

export default BaseColor;

export const BaseStyles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  loaderModal: {
    minHeight: 0,
    width: "auto",
    padding: moderateScale(16),
    alignSelf: "center",
  },
  zIndex1: {
    zIndex: 1,
  },
});
