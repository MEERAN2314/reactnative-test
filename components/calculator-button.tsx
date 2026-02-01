import { useThemeColor } from '@/hooks/use-theme-color';
import * as Haptics from 'expo-haptics';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import Animated, {
    runOnJS,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming,
} from 'react-native-reanimated';

interface CalculatorButtonProps {
  title: string;
  onPress: () => void;
  type?: 'number' | 'operator' | 'function' | 'scientific';
  size?: 'normal' | 'large';
  style?: ViewStyle;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function CalculatorButton({ 
  title, 
  onPress, 
  type = 'number', 
  size = 'normal',
  style 
}: CalculatorButtonProps) {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);
  
  // Theme colors based on button type
  const getButtonColors = () => {
    switch (type) {
      case 'operator':
        return {
          bg: useThemeColor({}, 'operatorBtn'),
          text: useThemeColor({}, 'operatorBtnText'),
        };
      case 'function':
        return {
          bg: useThemeColor({}, 'functionBtn'),
          text: useThemeColor({}, 'functionBtnText'),
        };
      case 'scientific':
        return {
          bg: useThemeColor({}, 'scientificBtn'),
          text: useThemeColor({}, 'scientificBtnText'),
        };
      default:
        return {
          bg: useThemeColor({}, 'numberBtn'),
          text: useThemeColor({}, 'numberBtnText'),
        };
    }
  };

  const colors = getButtonColors();
  const shadowColor = useThemeColor({}, 'shadow');

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
      opacity: opacity.value,
    };
  });

  const handlePressIn = () => {
    scale.value = withSpring(0.95, {
      damping: 15,
      stiffness: 300,
    });
    opacity.value = withTiming(0.8, { duration: 100 });
    
    runOnJS(Haptics.impactAsync)(Haptics.ImpactFeedbackStyle.Light);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, {
      damping: 15,
      stiffness: 300,
    });
    opacity.value = withTiming(1, { duration: 100 });
  };

  const buttonSize = size === 'large' ? styles.largeButton : styles.normalButton;

  return (
    <AnimatedPressable
      style={[
        styles.button,
        buttonSize,
        {
          backgroundColor: colors.bg,
          shadowColor,
        },
        animatedStyle,
        style,
      ]}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
    >
      <Text 
        style={[
          styles.buttonText,
          { color: colors.text },
          size === 'large' && styles.largeButtonText,
        ]}
      >
        {title}
      </Text>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  normalButton: {
    width: 70,
    height: 70,
    minHeight: 70,
  },
  largeButton: {
    width: 150,
    height: 70,
    minHeight: 70,
  },
  buttonText: {
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
    includeFontPadding: false,
    ...Platform.select({
      android: {
        textAlignVertical: 'center',
        lineHeight: 28,
      },
      ios: {
        lineHeight: 24,
      },
      default: {
        lineHeight: 24,
      },
    }),
  },
  largeButtonText: {
    fontSize: 20,
    ...Platform.select({
      android: {
        lineHeight: 24,
      },
      ios: {
        lineHeight: 20,
      },
      default: {
        lineHeight: 20,
      },
    }),
  },
});