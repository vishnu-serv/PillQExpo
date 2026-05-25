import CustomIcon from "@components/customIcon";
import CustomImage from "@components/customImage";
import { CustomInputField } from "@components/customInputField";
import CustomText from "@components/customText";
import { fontFamilyType } from "@config/fonts";
import BaseColor from "@config/theme";
import { imagePaths } from "@constants/imagePath";
import { moderateScale } from "@styles/index";
import { useState } from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Home() {
  const [name, setName] = useState("");
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Home Page</Text>
      <Text style={{ fontFamily: fontFamilyType.extraBold, fontSize: 20 }}>
        Hello with Inter SemiBold 🎉
      </Text>
      <CustomIcon
        name="Calendar"
        color={BaseColor.primary}
        size={moderateScale(20)}
      />

      <CustomImage
        source={imagePaths?.medDoc}
        ContainerStyle={styles?.comingSoonImg}
        loadingIndicatorSize="large"
      />

      <CustomInputField
        label="Enter your name"
        value={name}
        onChangeText={(e) => setName(e)}
        leftIcon={
          <CustomIcon
            name="Email"
            size={moderateScale(24)}
            color={BaseColor.textGray}
          />
        }
      />

      <CustomText>{name}</CustomText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16 },
  text: { fontSize: 20, marginBottom: 16 },
  comingSoonImg: {
    width: "65%",
    height: "auto",
    aspectRatio: 1,
  },
});
