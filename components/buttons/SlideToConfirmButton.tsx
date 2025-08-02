import { FontAwesome5 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Dimensions, StyleSheet, Text } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  Extrapolation,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

const { width: screenWidth } = Dimensions.get('window');

interface SlideToConfirmButtonProps {
  text: string;
  onSlideComplete: () => void;
  iconName?: string;
  iconColor?: string;
  backgroundColor?: string;
  thumbColor?: string;
  textColor?: string;
  width?: number;
}

const SlideToConfirmButton: React.FC<SlideToConfirmButtonProps> = ({
  text,
  onSlideComplete,
  iconName = 'user-friends',
  iconColor = '#ffffff',
  backgroundColor = '#2E8B57',
  thumbColor = '#ffffff',
  textColor = '#ffffff',
  width = screenWidth * 0.85,
}) => {
  const translateX = useSharedValue(0);
  const pulse = useSharedValue(1);

  const buttonHeight = 60;
  const thumbSize = buttonHeight - 10;
  const maxTranslateX = width - thumbSize - 10;

  // Pulse animation for icon
  pulse.value = withRepeat(withTiming(1.15, { duration: 800 }), -1, true);

  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = Math.min(maxTranslateX, Math.max(0, event.translationX));
    })
    .onEnd(() => {
      if (translateX.value >= maxTranslateX * 0.9) {
        translateX.value = withSpring(maxTranslateX, { damping: 15, stiffness: 120 }, () => {
          runOnJS(onSlideComplete)();
          translateX.value = withSpring(0);
        });
      } else {
        translateX.value = withSpring(0);
      }
    });

  const animatedThumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }, { scale: pulse.value }],
  }));

  const animatedTextStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      translateX.value,
      [0, maxTranslateX * 0.4, maxTranslateX],
      [1, 0.5, 0],
      Extrapolation.CLAMP
    );
    const translate = interpolate(
      translateX.value,
      [0, maxTranslateX],
      [0, 20],
      Extrapolation.CLAMP
    );
    return {
      opacity,
      transform: [{ translateX: translate }],
    };
  });

  return (
    <LinearGradient
      colors={['#00c6ff', '#0072ff']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={[styles.buttonContainer, { width, height: buttonHeight }]}
    >
      <GestureDetector gesture={panGesture}>
        <Animated.View
          style={[
            styles.thumb,
            {
              width: thumbSize,
              height: thumbSize,
              borderRadius: thumbSize / 2,
              backgroundColor: thumbColor,
            },
            animatedThumbStyle,
          ]}
        >
          <FontAwesome5 name={iconName as any} size={thumbSize * 0.5} color={iconColor} />
        </Animated.View>
      </GestureDetector>

      <Animated.View
        style={[
          styles.textContainer,
          animatedTextStyle,
          { left: thumbSize + 12, right: 10 },
        ]}
      >
        <Text style={[styles.buttonText, { color: textColor }]}>{text}</Text>
      </Animated.View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'flex-start',
    overflow: 'hidden',
    paddingHorizontal: 5,
    shadowColor: '#00c6ff',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 10,
  },
  thumb: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    zIndex: 10,
  },
  textContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
  },
  buttonText: {
    fontSize: 17,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});

export default SlideToConfirmButton;
