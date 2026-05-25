import React, { ReactNode, useState } from "react";
import { View, ActivityIndicator, StyleProp, ViewStyle } from "react-native";
import { Image as ExpoImage, ImageProps as ExpoImageProps } from "expo-image";
import styles from "./styles";
import BaseColor from "@config/theme";

interface CImageProps extends Omit<ExpoImageProps, "style" | "source"> {
  source: string | number; // required main image
  thumbnailSource?: string | number; // expo-image allows URI or require()
  ContainerStyle?: StyleProp<ViewStyle>;
  ImageStyle?: StyleProp<any>;
  loadingIndicator?: boolean;
  loadingIndicatorSize?: "small" | "large";
  children?: ReactNode; // explicitly add children
}

const CustomImage = ({
  source,
  thumbnailSource,
  ContainerStyle,
  ImageStyle,
  contentFit = "cover", // same as resizeMode in expo-image
  loadingIndicator = true,
  loadingIndicatorSize = "small",
  onLoadStart,
  onLoadEnd,
  children,
  ...restProps
}: CImageProps) => {
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const handleOnLoadStart = () => {
    setIsLoading(true);
    onLoadStart?.();
  };
  const handleOnLoadEnd = () => {
    setIsLoading(false);
    onLoadEnd?.();
  };

  return (
    <View style={[styles.container, ContainerStyle]}>
      {isLoading && thumbnailSource ? (
        <ExpoImage
          source={thumbnailSource}
          style={[styles.image, ImageStyle]}
          contentFit={contentFit}
        />
      ) : (
        isLoading &&
        loadingIndicator && (
          <ActivityIndicator
            size={loadingIndicatorSize}
            color={BaseColor.black}
            style={styles.loader}
          />
        )
      )}
      <ExpoImage
        source={source}
        style={[styles.image, ImageStyle]}
        contentFit={contentFit}
        onLoadStart={handleOnLoadStart}
        onLoadEnd={handleOnLoadEnd}
        {...restProps}
      >
        {children}
      </ExpoImage>
    </View>
  );
};

export default CustomImage;
