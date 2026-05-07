import { colors } from "@/shared/constants/colors";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import React, { memo, useEffect, useMemo, useRef } from "react";
import { Animated, Easing, StyleSheet, View } from "react-native";

const ITEM_WIDTH = 100;
const ITEM_HEIGHT = 160;
const GAP = 10;
const COLUMN_WIDTH = ITEM_WIDTH;
const COLUMNS_COUNT = 10;

const images = [
  require("../../../assets/images/home/1.png"),
  require("../../../assets/images/home/2.png"),
  require("../../../assets/images/home/3.png"),
  require("../../../assets/images/home/4.png"),
  require("../../../assets/images/home/5.png"),
  require("../../../assets/images/home/6.png"),
];

const LOOP_HEIGHT = (ITEM_HEIGHT + GAP) * images.length;

function shuffleArray<T>(array: T[]) {
  return [...array].sort(() => Math.random() - 0.5);
}

const CarouselColumn = memo(function CarouselColumn({
  reverse = false,
  slow = false,
}: {
  reverse?: boolean;
  slow?: boolean;
}) {
  const translateY = useRef(
    new Animated.Value(reverse ? -LOOP_HEIGHT : 0)
  ).current;

  const columnImages = useMemo(() => shuffleArray(images), []);
  const duplicatedImages = useMemo(
    () => [...columnImages, ...columnImages],
    [columnImages]
  );

  useEffect(() => {
    translateY.setValue(reverse ? -LOOP_HEIGHT : 0);

    const animation = Animated.loop(
      Animated.timing(translateY, {
        toValue: reverse ? 0 : -LOOP_HEIGHT,
        duration: slow ? 30000 : 17000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
      { resetBeforeIteration: true }
    );

    animation.start();

    return () => animation.stop();
  }, [translateY, reverse, slow]);

  return (
    <View style={styles.column}>
      <Animated.View
        style={[
          styles.columnInner,
          {
            transform: [{ translateY }],
          },
        ]}
      >
        {duplicatedImages.map((image, index) => (
          <View key={index} style={styles.heroCarouselItem}>
            <Image
              source={image}
              style={styles.image}
              contentFit="cover"
              cachePolicy="memory-disk"
              recyclingKey={`home-carousel-${index}`}
            />
          </View>
        ))}
      </Animated.View>
    </View>
  );
});

export default function HeroCarousel() {
  return (
    <View style={styles.container}>
      <View style={styles.heroCarousel}>
        {Array.from({ length: COLUMNS_COUNT }).map((_, index) => (
          <CarouselColumn
            key={index}
            reverse={index % 2 === 1}
            slow={index % 2 === 1}
          />
        ))}
      </View>

      <LinearGradient
        colors={["rgba(242,242,242,0)", colors.background]}
        locations={[0, 1]}
        style={styles.bottomFade}
        pointerEvents="none"
      />
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: "58%",
        width: "100%",
        overflow: "hidden",
      },

  heroCarousel: {
    flexDirection: "row",
    gap: GAP,
    height: 700,
    width: (COLUMN_WIDTH + GAP) * COLUMNS_COUNT,
    overflow: "hidden",
    transform: [{ rotate: "15deg" }],
    left: -100,
  },

  column: {
    width: COLUMN_WIDTH,
    height: "100%",
    overflow: "hidden",
  },

  columnInner: {
    gap: GAP,
  },

  heroCarouselItem: {
    width: ITEM_WIDTH,
    height: ITEM_HEIGHT,
    flexShrink: 0,
  },

  image: {
    width: "100%",
    height: "100%",
    borderRadius: 16,
    opacity: 0.7
  },

  bottomFade: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 120,
  },
});