import {
  View,
  StatusBar,
  Linking,
  ViewStyle,
  BackHandler,
  Alert,
} from "react-native";
import React, { useEffect, useState } from "react";
import BaseColor, { BaseStyles } from "@config/theme";
import CustomImage from "@components/customImage";
import { imagePaths } from "@constants/imagePath";
import { moderateScale } from "@styles/index";
import CustomText from "@components/customText";
import CustomButton from "@components/customButton";
import DividerWithText from "@components/dividerWithText";
import { navigationStrings } from "@constants/navigationStrings";
import BaseSettings from "@config/settings";
import { styles } from "./style";
import { useIsFocused } from "@react-navigation/native";
import NetInfo from "@react-native-community/netinfo";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "@Navigation/Routes";
import StagingIndicator from "@components/stagingIndicator";
import { router, useRouter } from "expo-router";
// import changeNavigationBarColor from "react-native-navigation-bar-color";

const TermsAndPrivacyText = ({
  containerStyle,
}: {
  containerStyle?: ViewStyle;
}) => {
  const handleTermsPress = () => {
    Linking.openURL(BaseSettings.termsAndConditionsUrl); // Replace with your real URL
  };

  const handlePrivacyPress = () => {
    Linking.openURL(BaseSettings.privacyPolicyUrl); // Replace with your real URL
  };

  return (
    <View style={[styles.bottomTextContainer, containerStyle]}>
      <CustomText color={BaseColor.white} textAlign="center">
        By proceeding, you agree to our&nbsp;
        <CustomText
          suppressHighlighting
          onPress={handleTermsPress}
          color={BaseColor.white}
          fontWeight={"bold"}
          style={styles.bottomTextLink}
        >
          Terms & Conditions
        </CustomText>
      </CustomText>
      <CustomText color={BaseColor.white} textAlign="center">
        and that you have read our&nbsp;
        <CustomText
          suppressHighlighting
          onPress={handlePrivacyPress}
          color={BaseColor.white}
          fontWeight={"bold"}
          style={styles.bottomTextLink}
        >
          Privacy Policy
        </CustomText>
        .
      </CustomText>
    </View>
  );
};

//SECTION - Main Welcome Component
const Welcome = ({}: {}) => {
  const router = useRouter();
  const [isConnected, setIsConnected] = useState<boolean>(true);
  const [containerHeight, setContainerHeight] = useState(0);

  const getSizePercentage = (percentage: number) => {
    return (containerHeight * percentage) / 100;
  };

  // const isFocused = useIsFocused();
  // useEffect(() => {
  //   if (isFocused) {
  //     changeNavigationBarColor(BaseColor.primary);
  //   } else {
  //     changeNavigationBarColor(BaseColor.background, true);
  //   }
  // }, [isFocused]);

  useEffect(() => {
    const backAction = () => {
      Alert.alert("Exit App", "Are you sure you want to exit?", [
        {
          text: "Cancel",
          onPress: () => null,
          style: "cancel",
        },
        {
          text: "Yes",
          onPress: () => BackHandler.exitApp(),
        },
      ]);
      return true; // Prevent default back button behavior
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove(); // Cleanup on unmount
  }, []);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsConnected(state.isConnected ?? false); // Update the connection status
    });

    return () => {
      unsubscribe(); // Cleanup on unmount
    };
  }, []);

  useEffect(() => {
    if (!isConnected) {
      Alert.alert(
        "No Internet",
        "Please connect to the internet before proceeding."
      );
    }
  }, [isConnected]);

  const handleBtnPress = (path: string) => {
    console.log("🚀 ~ handleBtnPress ~ path:", path);
    if (isConnected) {
      router.push(`/(authRoutes)/${path}`); // ✅ expo-router navigation
    } else {
      Alert.alert(
        "No Internet Connection",
        "Please connect to the internet to proceed."
      );
    }
  };

  return (
    <View style={BaseStyles.flex}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={BaseColor.transparent}
        translucent
      />
      <CustomImage
        source={imagePaths?.welcomeFamily}
        ContainerStyle={styles.familyImageContainer}
      />
      <View
        style={styles.contentContainer}
        onLayout={(event) => {
          const { height } = event.nativeEvent.layout;
          setContainerHeight(height);
        }}
      >
        {/* <StagingIndicator Shape="Pill" /> */}
        <CustomText
          color={BaseColor.white}
          fontSize={moderateScale(25)}
          fontWeight={"bold"}
          textAlign="center"
        >
          {"Discover how easy\nmanaging meds can be!"}
        </CustomText>

        <CustomButton
          title="Sign Up"
          containerStyle={[
            styles.signUpBtn,
            {
              marginTop: getSizePercentage(8),
            },
          ]}
          textStyle={[
            styles.signUpBtnText,
            {
              fontSize: moderateScale(20),
            },
          ]}
          onPress={() => handleBtnPress(navigationStrings.REGISTER)}
        />

        <DividerWithText
          color={BaseColor.white}
          containerStyle={[
            styles.dividerContainer,
            {
              marginTop: getSizePercentage(5),
            },
          ]}
        />

        <CustomButton
          title="Log in as a Guest"
          containerStyle={[
            styles.guestLoginBtn,
            {
              marginVertical: getSizePercentage(3.5),
            },
          ]}
          textStyle={styles.guestLoginBtnText}
          onPress={() => handleBtnPress(navigationStrings.LOGIN_AS_GUEST)}
        />

        <CustomText
          color={BaseColor.white}
          textAlign="center"
          fontSize={moderateScale(16)}
        >
          Already have an account?&nbsp;
          <CustomText
            suppressHighlighting
            color={BaseColor.white}
            fontWeight="bold"
            fontSize={moderateScale(16)}
            onPress={() => handleBtnPress(navigationStrings.LOGIN)}
          >
            Log in
          </CustomText>
        </CustomText>

        <TermsAndPrivacyText />
      </View>
    </View>
  );
};

export default Welcome;
