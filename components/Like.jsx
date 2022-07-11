import React, { useState } from "react";
import { Pressable } from "react-native";
import likeFilledIcon from "@Assets/likeFilledIcon.svg";
import likeOutlinedIcon from "@Assets/likeOutlinedIcon.svg";
import { SvgXml } from "react-native-svg";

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
      <SvgXml xml={active ? likeFilledIcon : likeOutlinedIcon} />
    </Pressable>
  );
};
