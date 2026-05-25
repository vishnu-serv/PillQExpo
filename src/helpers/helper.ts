import { Platform } from "react-native";
import * as Application from "expo-application";
import * as Crypto from "expo-crypto";

export const fetchDeviceId = async () => {
  try {
    let deviceId: string;

    if (Platform.OS === "android") {
      deviceId = (await Application.getAndroidId()) ?? "unknown";
    } else if (Platform.OS === "ios") {
      deviceId = (await Application.getIosIdForVendorAsync()) ?? "unknown";
    } else {
      deviceId = Application.applicationId ?? "unknown";
    }
    console.log("🚀 ~ fetchDeviceId ~ deviceId:", deviceId);

    return await Crypto.digestStringAsync(
      Crypto.CryptoDigestAlgorithm.SHA256,
      deviceId
    );
  } catch (error) {
    console.log("🚀 🚨 fetchDeviceId error:", error);
    return null;
  }
};

export const getPercentageValue = ({
  actualVal,
  percentage,
}: {
  actualVal: number;
  percentage: number;
}) => {
  return Math.round((actualVal * percentage) / 100);
};
