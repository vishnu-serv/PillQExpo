import CustomIcon from "@components/customIcon";
import CustomText from "@components/customText";
import BaseColor from "@config/theme";
import { moderateScale } from "@styles/index";
import React, { forwardRef, useCallback, useMemo, useState } from "react";
import {
  View,
  TextInput,
  TextInputProps,
  ViewStyle,
  StyleProp,
  TextStyle,
  NativeSyntheticEvent,
  TextInputFocusEventData,
  Pressable,
  ActivityIndicator,
} from "react-native";
import styles, { getInputStyles } from "./styles";

interface CustomInputFieldProps extends TextInputProps {
  label?: string;
  required?: boolean; //for an asterisk (*) on required fields
  onBlur?: TextInputProps["onBlur"];
  onFocus?: TextInputProps["onFocus"];
  error?: string;
  placeholder?: string;
  value?: string;
  onChangeText?: TextInputProps["onChangeText"];
  containerStyle?: ViewStyle;
  disabled?: boolean;
  readOnly?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  multiline?: boolean;
  inputStyle?: StyleProp<TextStyle>;
  inputContainerStyle?: ViewStyle;
  secureTextEntry?: boolean;
  loading?: boolean;
  searchFeild?: boolean;
}

const LeftIcon = ({
  leftIcon,
  searchFeild,
}: {
  leftIcon?: React.ReactNode;
  searchFeild?: boolean;
}) => {
  if (leftIcon) {
    return <View style={styles.leftIcon}>{leftIcon}</View>;
  }

  if (searchFeild) {
    return (
      <View style={styles.leftIcon}>
        <CustomIcon
          name="Search"
          size={moderateScale(25)}
          color={BaseColor.textSecondary}
        />
      </View>
    );
  }
  return null;
};

const RightIcon = ({
  loading,
  rightIcon,
  secureTextEntry,
  showPassword,
  togglePasswordVisibility,
  searchFeild,
  value,
  onChangeText,
}: {
  loading?: boolean;
  rightIcon?: React.ReactNode;
  secureTextEntry?: boolean;
  showPassword?: boolean;
  togglePasswordVisibility?: () => void;
  searchFeild?: boolean;
  value?: string;
  onChangeText?: (value: string) => void;
}) => {
  if (loading) {
    return (
      <ActivityIndicator color={BaseColor.primary} style={styles.rightIcon} />
    );
  }

  if (rightIcon) {
    return <View style={styles.rightIcon}>{rightIcon}</View>;
  }
  if (searchFeild) {
    if (value?.trim()) {
      return (
        <Pressable
          hitSlop={10}
          style={({ pressed }) => [
            { transform: [{ scale: pressed ? 0.9 : 1 }] },
          ]}
          onPress={() => onChangeText?.("")}
        >
          <CustomIcon
            name="Close"
            size={moderateScale(20)}
            color={BaseColor.textSecondary}
          />
        </Pressable>
      );
    }
  }

  if (secureTextEntry) {
    return (
      <Pressable
        hitSlop={15}
        onPress={togglePasswordVisibility}
        style={({ pressed }) => [
          styles.rightIcon,
          {
            transform: [{ scale: pressed ? 0.9 : 1 }],
          },
        ]}
      >
        <CustomIcon
          name={showPassword ? "EyeHide" : "Eye"}
          size={moderateScale(25)}
          color={BaseColor.textSecondary}
        />
      </Pressable>
    );
  }
  return null;
};
export const CustomInputField = forwardRef(
  (
    {
      label,
      required = false,
      onBlur = () => {},
      onFocus = () => {},
      error,
      placeholder,
      value,
      onChangeText,
      containerStyle,
      disabled = false,
      readOnly = false,
      leftIcon,
      rightIcon,
      multiline = false,
      inputStyle,
      inputContainerStyle,
      secureTextEntry = false,
      loading,
      searchFeild,
      ...rest
    }: CustomInputFieldProps,
    ref: any
  ) => {
    const isError = Boolean(error?.trim());
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [isFocused, setIsFocused] = useState<boolean>(false);

    const dynamicStyles = useMemo(
      () =>
        getInputStyles({
          isError,
          disabled,
          multiline,
          isFocused,
          readOnly,
        }),
      [isError, disabled, multiline, isFocused, readOnly]
    );
    function handleOnFocus(e: NativeSyntheticEvent<TextInputFocusEventData>) {
      setIsFocused(true);
      onFocus(e);
    }

    function handleOnBlur(e: NativeSyntheticEvent<TextInputFocusEventData>) {
      setIsFocused(false);
      onBlur(e);
      setShowPassword(false);
    }

    const togglePasswordVisibility = useCallback(
      () => setShowPassword((prev) => !prev),
      []
    );

    return (
      <View style={[styles.container, dynamicStyles.container, containerStyle]}>
        {label && (
          <View style={styles.labelContainer}>
            <CustomText style={styles.label} fontWeight="semiBold">
              {label}
            </CustomText>
            {required && (
              <CustomText color={BaseColor.error} fontSize={moderateScale(14)}>
                *
              </CustomText>
            )}
          </View>
        )}
        <View
          style={[
            styles.InputContainer,
            dynamicStyles.InputContainer,
            inputContainerStyle,
          ]}
        >
          <LeftIcon leftIcon={leftIcon} searchFeild={searchFeild} />
          <TextInput
            allowFontScaling={false} //NOTE - To Lock system Font scalling
            ref={ref}
            style={[styles.textInput, dynamicStyles.textInput, inputStyle]}
            value={value}
            onChangeText={onChangeText}
            cursorColor={BaseColor.primary}
            secureTextEntry={secureTextEntry && !showPassword}
            placeholder={placeholder ?? `Enter ${label ?? "Value"}`}
            placeholderTextColor={BaseColor.textSecondary}
            multiline={multiline}
            numberOfLines={multiline ? 10 : 1}
            onFocus={handleOnFocus}
            onBlur={handleOnBlur}
            selectionColor={BaseColor.primary}
            readOnly={readOnly || disabled}
            contextMenuHidden={secureTextEntry}
            {...rest}
          />
          <RightIcon
            loading={loading}
            rightIcon={rightIcon}
            secureTextEntry={secureTextEntry}
            showPassword={showPassword}
            togglePasswordVisibility={togglePasswordVisibility}
            searchFeild={searchFeild}
            value={value}
            onChangeText={onChangeText}
          />
        </View>
        {isError && (
          <CustomText
            color={BaseColor.error}
            fontSize={moderateScale(12)}
            fontWeight="semiBold"
            style={styles.error}
          >
            {error}
          </CustomText>
        )}
      </View>
    );
  }
);
