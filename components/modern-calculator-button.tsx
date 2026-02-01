import * as Haptics from 'expo-haptics';
import React from 'react';
import { Pressable, StyleSheet, useColorScheme, ViewStyle } from 'react-native';
import Animated, {
    interpolate,
    interpolateColor,
    runOnJS,
    useAnimatedStyle,
    useSharedValue,
    withSequence,
    withSpring,
    withTiming,
} from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface ModernCalculatorButtonProps {
  title: string;
  onPress: () => void;
  type?: 'number' | 'operator' | 'function' | 'scientific';
  size?: 'normal' | 'large';
  style?: ViewStyle;
  disabled?: boolean;
}

export function ModernCalculatorButton({ 
  title, 
  onPress, 
  type = 'number', 
  size = 'normal',
  style,
  disabled = false,
}: ModernCalculatorButtonProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  // Animated values
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);
  const rotation = useSharedValue(0);
  const backgroundColor = useSharedValue(0);
  const borderWidth = useSharedValue(0);
  const shadowOpacity = useSharedValue(0.3);
  const elevation = useSharedValue(8);

  // Get colors based on type and theme
  const getColors = () => {
    switch (type) {
      case 'operator':
        return {
          bg: '#f59e0b',
          bgPressed: '#d97706',
          text: '#ffffff',
          shadow: '#f59e0b',
        };
      case 'function':
        return {
          bg: isDark ? '#6b7280' : '#9ca3af',
          bgPressed: isDark ? '#4b5563' : '#6b7280',
          text: isDark ? '#ffffff' : '#1f2937',
          shadow: '#6b7280',
        };
      case 'scientific':
        return {
          bg: '#3b82f6',
          bgPressed: '#2563eb',
          text: '#ffffff',
          shadow: '#3b82f6',
        };
      default:
        return {
          bg: isDark ? '#374151' : '#ffffff',
          bgPressed: isDark ? '#4b5563' : '#f3f4f6',
          text: isDark ? '#ffffff' : '#1f2937',
          shadow: isDark ? '#374151' : '#d1d5db',
        };
    }
  };

  const colors = getColors();

  // Animation styles
  const animatedStyle = useAnimatedStyle(() => {
    const bgColor = interpolateColor(
      backgroundColor.value,
      [0, 1],
      [colors.bg, colors.bgPressed]
    );

    return {
      transform: [
        { scale: scale.value },
        { rotate: `${rotation.value}deg` }
      ],
      opacity: opacity.value,
      backgroundColor: bgColor,
      borderWidth: borderWidth.value,
      borderColor: isDark ? '#64748b' : '#e5e7eb',
      shadowColor: colors.shadow,
      shadowOffset: {
        width: 0,
        height: interpolate(scale.value, [0.9, 1], [2, 6]),
      },
      shadowOpacity: shadowOpacity.value,
      shadowRadius: interpolate(scale.value, [0.9, 1], [3, 8]),
      elevation: elevation.value,
    };
  });

  const textAnimatedStyle = useAnimatedStyle(() => ({
    color: colors.text,
    fontSize: size === 'large' ? 18 : 22,
    transform: [{ scale: interpolate(scale.value, [0.9, 1], [0.95, 1]) }],
  }));

  const handlePressIn = () => {
    if (disabled) return;
    
    // Haptic feedback
    runOnJS(Haptics.impactAsync)(Haptics.ImpactFeedbackStyle.Light);
    
    // Scale and color animation
    scale.value = withSpring(0.92, {
      damping: 15,
      stiffness: 400,
    });
    
    backgroundColor.value = withTiming(1, { duration: 150 });
    borderWidth.value = withTiming(2, { duration: 150 });
    shadowOpacity.value = withTiming(0.5, { duration: 150 });
    elevation.value = withTiming(12, { duration: 150 });
    
    // Subtle rotation for scientific functions
    if (type === 'scientific') {
      rotation.value = withSequence(
        withTiming(2, { duration: 100 }),
        withTiming(-2, { duration: 100 }),
        withTiming(0, { duration: 100 })
      );
    }
  };

  const handlePressOut = () => {
    if (disabled) return;
    
    scale.value = withSpring(1, {
      damping: 15,
      stiffness: 400,
    });
    
    backgroundColor.value = withTiming(0, { duration: 200 });
    borderWidth.value = withTiming(0, { duration: 200 });
    shadowOpacity.value = withTiming(0.3, { duration: 200 });
    elevation.value = withTiming(8, { duration: 200 });
  };

  const handlePress = () => {
    if (disabled) return;
    
    // Success haptic
    runOnJS(Haptics.impactAsync)(Haptics.ImpactFeedbackStyle.Medium);
    
    // Bounce animation
    scale.value = withSequence(
      withTiming(1.1, { duration: 100 }),
      withSpring(1, { damping: 12, stiffness: 300 })
    );
    
    // Call the actual onPress
    runOnJS(onPress)();
  };

  const buttonStyle = [
    styles.button,
    size === 'large' ? styles.largeButton : styles.normalButton,
    { opacity: disabled ? 0.5 : 1 },
    style,
  ];

  return (
    <AnimatedPressable
      style={[buttonStyle, animatedStyle]}
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
    >
      <Animated.Text style={[styles.buttonText, textAnimatedStyle]}>
        {title}
      </Animated.Text>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
  },
  normalButton: {
    width: 70,
    height: 70,
  },
  largeButton: {
    width: 150,
    height: 70,
  },
  buttonText: {
    fontWeight: '600',
    textAlign: 'center',
  },
});