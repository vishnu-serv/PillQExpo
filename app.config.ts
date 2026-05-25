// app.config.js
export default ({ config }) => ({
  ...config,
  expo: {
    name: "PillQExpo",
    slug: "PillQExpo",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./src/assets/images/medDoc.png",
    scheme: "pillqexpo",
    userInterfaceStyle: "automatic",
    newArchEnabled: true,
    splash: {
      image: "./src/assets/images/medDoc.png",
      resizeMode: "contain",
      backgroundColor: "#ffffff",
    },
    ios: {
      supportsTablet: true,
      icon: "./src/assets/images/icon.png",
      bundleIdentifier: "com.anonymous.PillQExpo",
      infoPlist: {
        NSCameraUsageDescription:
          "Allow PillQExpo to access your camera to take photos.",
        NSPhotoLibraryUsageDescription:
          "Allow PillQExpo to access your photo library to upload images.",
        NSMicrophoneUsageDescription:
          "Allow PillQExpo to use your microphone for video recording.",
        UIFileSharingEnabled: true,
        LSSupportsOpeningDocumentsInPlace: true,
      },
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./src/assets/images/icon.png",
        backgroundColor: "#ffffff",
      },
      edgeToEdgeEnabled: true,
      package: "com.anonymous.PillQExpo",
      permissions: [
        "CAMERA",
        "READ_EXTERNAL_STORAGE",
        "WRITE_EXTERNAL_STORAGE",
        "RECORD_AUDIO",
        "MANAGE_EXTERNAL_STORAGE",
      ],
    },
    web: {
      bundler: "metro",
      output: "static",
      favicon: "./src/assets/images/favicon.png",
    },
    plugins: [
      "expo-router",
      [
        "expo-image-picker",
        {
          photosPermission:
            "The app accesses your photos to let you share them with your friends.",
          cameraPermission:
            "The app needs access to your camera to take photos.",
          microphonePermission:
            "The app needs access to your microphone to record videos with sound.",
        },
      ],
    ],
    experiments: {
      typedRoutes: true,
    },
    extra: {
      BASE_API_URL: "https://stagging.pillq.com/api",
      MED_API_URL: "https://rxnav.nlm.nih.gov/REST/approximateTerm.json",
      MEDICAL_CONDITION_API:
        "https://rxnav.nlm.nih.gov/REST/rxclass/class/byRxcui.json?rxcui=",
      MEDICAL_CONDITION_SEARCH_API:
        "https://clinicaltables.nlm.nih.gov/api/conditions/v3/search",
      MEDICINE_FORM_API: "https://rxnav.nlm.nih.gov/REST/rxcui/",
    },
  },
});
