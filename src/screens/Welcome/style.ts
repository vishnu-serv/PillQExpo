import { fontWeightObj } from "@components/customText";
import BaseColor from "@config/theme";
import { horizontalScale, moderateScale } from "@styles/index";
import { StyleSheet } from "react-native";

const aspectRatio = (width: number, height: number) => width / height;

export const styles = StyleSheet.create({
  familyImageContainer: {
    width: "100%",
    height: undefined,
    aspectRatio: aspectRatio(834, 702), // Original Image Dimensions
    borderRadius: 0,
  },
  contentContainer: {
    flex: 1,
    backgroundColor: BaseColor.primary,
    justifyContent: "flex-end",
  },
  signUpBtn: {
    marginHorizontal: moderateScale(16),
    backgroundColor: BaseColor.white,
  },
  signUpBtnText: {
    fontFamily: fontWeightObj.bold,
    color: BaseColor.primary,
  },
  dividerContainer: {
    marginVertical: 0,
  },
  guestLoginBtn: {
    backgroundColor: BaseColor.primary,
  },
  guestLoginBtnText: {
    fontFamily: fontWeightObj.bold,
    fontSize: moderateScale(20),
  },
  bottomTextContainer: {
    paddingVertical: moderateScale(25),
    paddingHorizontal: horizontalScale(16),
    alignItems: "center",
  },
  bottomTextLink: {
    textDecorationLine: "underline",
  },
});
