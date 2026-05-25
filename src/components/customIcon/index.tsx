// components/CustomIcon.tsx
import { createIconSetFromIcoMoon } from "@expo/vector-icons";
import icoMoonConfig from "../../assets/fonts/selection.json";
import { TextStyle } from "react-native";
import React from "react";

type IconName =
  | "Eye"
  | "EyeHide"
  | "Upload"
  | "Filter"
  | "Manage"
  | "ManageFill"
  | "Report"
  | "ReportFill"
  | "Medications"
  | "MedicationsFill"
  | "Home"
  | "HomeFill"
  | "Edit"
  | "Delete"
  | "Plus"
  | "Close"
  | "Undo"
  | "Info"
  | "PillBox"
  | "Last-Taken"
  | "CustomNote"
  | "MedWhen"
  | "Search"
  | "ChevronLeft"
  | "ChevronRight"
  | "Notification"
  | "AddMedicine"
  | "CheckMark"
  | "Schedule"
  | "Camera"
  | "VerticalDots"
  | "EditProfile"
  | "NonBinary"
  | "Female"
  | "Male"
  | "User"
  | "Phone"
  | "PasswordLock"
  | "OTPLock"
  | "DOB"
  | "Email"
  | "Calendar"
  | "exclamationMark"
  | "WarningTriangle"
  | "LockFilled"
  | "LogOut"
  | "PlusPillBox"
  | "UpdateStock"
  | "PrivacyPolicy"
  | "TermsConditions"
  | "Minus"
  | "Support"
  | "CrossCircleFilled"
  | "InfoFilled"
  | "CheckMarkCircleFilled";

interface CustomIconProps {
  name: IconName;
  size?: number;
  color?: string;
  style?: TextStyle | TextStyle[];
}

const CustomIconComponent: any = createIconSetFromIcoMoon(
  icoMoonConfig,
  "IcoMoon",
  require("../../assets/fonts/PillQ-Icon.ttf")
);

const CustomIcon: React.FC<CustomIconProps> = (prop) => {
  return <CustomIconComponent {...prop} />;
};

export default CustomIcon;
// const CustomIcon = createIconSetFromIcoMoon(
//   icoMoonConfig,
//   "IcoMoon", // must match the font name in useFonts()
//   "icomoon.ttf"
// );
