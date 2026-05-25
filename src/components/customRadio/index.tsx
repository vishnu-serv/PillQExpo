import { Pressable, StyleSheet, View } from "react-native";
import React from "react";
import CustomText from "@components/customText";
import BaseColor from "@config/theme";
import { moderateScale } from "@styles/index";

interface CustomRadioProps {
  label: string;
  value: boolean;
  onPress?: (value: string) => void;
  disabled?: boolean;
}

const CustomRadio = ({
  label,
  value,
  onPress = () => {},
  disabled = false,
}: CustomRadioProps) => {
  return (
    <Pressable
      onPress={() => onPress(label)}
      disabled={disabled}
      style={({ pressed }) => [
        styles.containerStyle,
        disabled && styles.disabledContainer,
      ]}
    >
      <View style={styles.radioContainer}>
        <View style={[styles.outerCircle, value && styles.selectedOuterCircle]}>
          {value && <View style={styles.radioDot} />}
        </View>
      </View>
      <CustomText
        style={styles.labelStyle}
        fontWeight="medium"
        fontSize={moderateScale(16)}
      >
        {label}
      </CustomText>
    </Pressable>
  );
};

export default CustomRadio;

const styles = StyleSheet.create({
  containerStyle: {
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(12),
  },
  disabledContainer: {
    opacity: 0.5,
  },
  radioContainer: {
    width: moderateScale(20),
    height: moderateScale(20),
    alignItems: "center",
    justifyContent: "center",
  },
  outerCircle: {
    width: moderateScale(14),
    height: moderateScale(14),
    borderRadius: 50,
    backgroundColor: BaseColor.lightGray,
    justifyContent: "center",
    alignItems: "center",
  },
  selectedOuterCircle: {
    backgroundColor: BaseColor.primary,
  },
  radioDot: {
    width: moderateScale(6),
    height: moderateScale(6),
    borderRadius: 50,
    backgroundColor: BaseColor.white,
  },
  labelStyle: { flex: 1 },
});
