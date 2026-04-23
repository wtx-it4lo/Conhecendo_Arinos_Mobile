import React, { useState } from "react";
import { Image, View, ImageStyle, StyleProp, ViewStyle } from "react-native";
import { ImageIcon } from "lucide-react-native";

interface Props {
  src: string | number; // string = URL, number = require()
  style?: StyleProp<ImageStyle>;
}

export function ImageWithFallback({ src, style }: Props) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <View
        style={[
          style as StyleProp<ViewStyle>,
          {
            backgroundColor: "#F3F4F6",
            justifyContent: "center",
            alignItems: "center",
          },
        ]}
      >
        <ImageIcon size={32} color="#9CA3AF" />
      </View>
    );
  }

  // Se for require() (number), usa source direto
  if (typeof src === "number") {
    return (
      <Image source={src} style={style} onError={() => setHasError(true)} />
    );
  }

  // Se for URL (string)
  return (
    <Image
      source={{ uri: src }}
      style={style}
      onError={() => setHasError(true)}
    />
  );
}
