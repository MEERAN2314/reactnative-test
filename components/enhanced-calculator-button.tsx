import * as Haptics from 'expo-haptics';
import { styled } from 'nativewind';
import React from 'react';
import { Pressable, Text, useColorScheme } from 'react-native';
import Animated, {
    interpolateColor,
    runOnJS,
    useAnimatedStyle,
    useSharedValue,
    withSequence,
    withSpring,
    withTiming
} from 'react-native-reanimated';

const StyledPressable = styled(Pressable);
const StyledText = styled(Text);
const AnimatedPressable = Animated.createAnimatedComponent(StyledPressable);

interface EnhancedCalculatorButtonProps {
  title: string;
  onPress: () => void;
  type?: 'number' | 'operator' | 'function' | 'scientific';
  size?: 'normal' | 'large';
  className?: string;
  disabled?: boolean;
}

export function EnhancedCalculatorButton({ 
  title, 
  onPress, 
  type = 'number', 
  size = 'normal',
  className = '',
  disabled = false,
}: EnhancedCalculatorButtonProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  // Animated values
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);
  const rotation = useSharedValue(0);
  const backgroundColor = useSharedValue(0);
  const borderWidth = useSharedValue(0);
  const shadowOpacity = useSharedValue(0.2);

  // Get button styling based on type
  const getButtonClasses = () => {
    const baseClasses = `
      items-center justify-center rounded-2xl shadow-lg
      ${size === 'large' ? 'w-36 h-16' : 'w-16 h-16'}
      ${disabled ? 'opacity-50' : ''}
    `;
    
    switch (type) {
      case 'operator':
        return `${baseClasses} ${isDark ? 'bg-amber-500' : 'bg-amber-500'} shadow-amber-500/30`;
      case 'function':
        return `${baseClasses} ${isDark ? 'bg-gray-600' : 'bg-gray-400'} shadow-gray-500/30`;
      case 'scientific':
        return `${baseClasses} ${isDark ? 'bg-blue-600' : 'bg-blue-500'} shadow-blue-500/30`;
      default:
        return `${baseClasses} ${isDark ? 'bg-slate-700' : 'bg-white'} shadow-slate-500/20`;
    }
  };

  const getTextClasses = () => {
    const baseClasses = `font-semibold ${size === 'large' ? 'text-lg' : 'text-xl'}`;
    
    switch (type) {
      case 'operator':
      case 'scientific':
        return `${baseClasses} text-white`;
      case 'function':
        return `${baseClasses} ${isDark ? 'text-white' : 'text-gray-800'}`;
      default:
        return `${baseClasses} ${isDark ? 'text-white' : 'text-gray-900'}`;
    }
  };

  // Animation styles
  const animatedStyle = useAnimatedStyle(() => {
    const bgColor = interpolateColor(
      backgroundColor.value,
      [0, 1],
      [
        type === 'operator' ? '#f59e0b' : 
        type === 'scientific' ? '#3b82f6' : 
        type === 'function' ? '#6b7280' : 
        isDark ? '#334155' : '#ffffff',
        
        type === 'operator' ? '#d97706' : 
        type === 'scientific' ? '#2563eb' : 
        type === 'function' ? '#4b5563' : 
        isDark ? '#475569' : '#f1f5f9'
      ]
    );

    return {
      transform: [
        { scale: scale.value },
        { rotate: `${rotation.value}deg` }
      ],
      opacity: opacity.value,
      backgroundColor: bgColor,
      borderWidth: borderWidth.value,
      borderColor: isDark ? '#64748b' : '#e2e8f0',
      shadowOpacity: shadowOpacity.value,
      elevation: scale.value * 8,
    };
  });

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
    shadowOpacity.value = withTiming(0.4, { duration: 150 });
    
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
    shadowOpacity.value = withTiming(0.2, { duration: 200 });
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

  return (
    <AnimatedPressable
      className={`${getButtonClasses()} ${className}`}
      style={animatedStyle}
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
    >
      <StyledText className={getTextClasses()}>
        {title}
      </StyledText>
    </AnimatedPressable>
  );
}