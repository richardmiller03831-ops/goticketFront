import React, { useState } from "react";
import { Image, Pressable, View } from "react-native";
import like from "@Assets/like.png";
import likeActive from "@Assets/likeActive.png";

export const Like = ({ onPress, style }) => {
  const [active, setActive] = useState(false);

  const onClick = () => {
    setActive((prev) => !prev);
    if (onPress) onPress();
  };
  return (
    <Pressable
      onPress={onClick}
      style={[
        {
          position: "absolute",
          zIndex: 3,
          paddingTop: 22,
          right: 16,
        },
        style,
      ]}
    >
      <Image source={active ? likeActive : like} />
    </Pressable>
  );
};
