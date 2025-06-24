"use client";

import { Box } from "@mantine/core";
import Image from "next/image";

type PhoneMockupProps = {
  screenImage: string;
  alt?: string;
  width?: number;
  height?: number;
  phoneFrameImage?: string;
};

const PhoneMockup = ({
  screenImage,
  alt = "スマホスクリーン",
  width = 300,
  height = 600,
  phoneFrameImage = "/images/phone-frame.png",
}: PhoneMockupProps) => {
  const screenInset = {
    top: 60,
    left: 32,
    right: 32,
    bottom: 60,
  };

  return (
    <Box pos="relative" w={width} h={height}>
      {/* モックアップの枠 */}
      <Image
        src={phoneFrameImage}
        alt="スマホモックアップ"
        fill
        className="object-contain"
        priority
      />

      {/* 中に表示する画面 */}
      <Box
        pos="absolute"
        top={screenInset.top}
        left={screenInset.left}
        right={screenInset.right}
        bottom={screenInset.bottom}
        style={{ borderRadius: 12, overflow: "hidden" }}
      >
        <Image
          src={screenImage}
          alt={alt}
          fill
          className="object-cover"
          priority
        />
      </Box>
    </Box>
  );
};

export default PhoneMockup;
