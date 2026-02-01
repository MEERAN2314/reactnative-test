import { styled } from 'nativewind';
import React, { useEffect } from 'react';
import { ScrollView, Text, useColorScheme, View } from 'react-native';
import Animated, {
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withSequence,
    withSpring,
    withTiming
} from 'react-native-reanimated';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledScrollView = styled(ScrollView);
const AnimatedView = Animated.createAnimatedComponent(StyledView);
const AnimatedText = Animated.createAnimatedComponent(StyledText);

interface EnhancedCalculatorDisplayProps {
  value: string;
  history: string[];
  isScientificMode: boolean;
  memory?: number;
}

export function EnhancedCalculatorDisplay({ 
  value, 
  history, 
  isScientificMode,
  memory = 0 
}: EnhancedCalculatorDisplayProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  // Animated values
  const displayScale = useSharedValue(1);
  const displayOpacity = useSharedValue(1);
  const historyOpacity = useSharedValue(0);
  const modeIndicatorScale = useSharedValue(0);
  const memoryIndicatorOpacity = useSharedValue(0);
  const backgroundGlow = useSharedValue(0);
  const textGlow = useSharedValue(0);

  // Animate when value changes
  useEffect(() => {
    // Main display animation
    displayScale.value = withSequence(
      withTiming(1.05, { duration: 150 }),
      withSpring(1, { damping: 12, stiffness: 300 })
    );
    
    // Text glow effect for important calculations
    if (value.includes('=') || parseFloat(value) > 1000) {
      textGlow.value = withSequence(
        withTiming(1, { duration: 200 }),
        withDelay(500, withTiming(0, { duration: 300 }))
      );
    }
  }, [value]);

  // Animate history visibility
  useEffect(() => {
    historyOpacity.value = withTiming(history.length > 0 ? 1 : 0, { duration: 300 });
  }, [history.length]);

  // Animate scientific mode indicator
  useEffect(() => {
    modeIndicatorScale.value = withSpring(isScientificMode ? 1 : 0, {
      damping: 15,
      stiffness: 300,
    });
  }, [isScientificMode]);

  // Animate memory indicator
  useEffect(() => {
    memoryIndicatorOpacity.value = withTiming(memory !== 0 ? 1 : 0, { duration: 300 });
  }, [memory]);

  // Animation styles
  const displayAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: displayScale.value }],
    opacity: displayOpacity.value,
  }));

  const historyAnimatedStyle = useAnimatedStyle(() => ({
    opacity: historyOpacity.value,
    transform: [{ translateY: interpolate(historyOpacity.value, [0, 1], [-20, 0]) }],
  }));

  const modeIndicatorStyle = useAnimatedStyle(() => ({
    transform: [{ scale: modeIndicatorScale.value }],
    opacity: modeIndicatorScale.value,
  }));

  const memoryIndicatorStyle = useAnimatedStyle(() => ({
    opacity: memoryIndicatorOpacity.value,
    transform: [{ translateX: interpolate(memoryIndicatorOpacity.value, [0, 1], [-50, 0]) }],
  }));

  const backgroundStyle = useAnimatedStyle(() => ({
    opacity: interpolate(backgroundGlow.value, [0, 1], [0.1, 0.3]),
  }));

  const textGlowStyle = useAnimatedStyle(() => ({
    textShadowColor: isDark ? '#3b82f6' : '#1d4ed8',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: interpolate(textGlow.value, [0, 1], [0, 10]),
  }));

  const formatDisplayValue = (val: string) => {
    if (val.length > 12) {
      const num = parseFloat(val);
      if (!isNaN(num)) {
        return num.toExponential(6);
      }
    }
    return val;
  };

  return (
    <StyledView className={`
      relative rounded-3xl p-6 mb-6 min-h-32
      ${isDark ? 'bg-slate-800' : 'bg-white'}
      shadow-2xl
      ${isDark ? 'shadow-slate-900/50' : 'shadow-slate-300/50'}
    `}>
      {/* Background glow effect */}
      <AnimatedView 
        className={`absolute inset-0 rounded-3xl ${isDark ? 'bg-blue-500' : 'bg-blue-400'}`}
        style={backgroundStyle}
      />
      
      {/* Memory Indicator */}
      <AnimatedView 
        className="absolute top-4 left-6 px-3 py-1 rounded-full bg-green-500/20"
        style={memoryIndicatorStyle}
      >
        <StyledText className="text-green-400 text-xs font-semibold">
          M: {memory}
        </StyledText>
      </AnimatedView>

      {/* Scientific Mode Indicator */}
      <AnimatedView 
        className="absolute top-4 right-6 px-3 py-1 rounded-full bg-blue-500/20"
        style={modeIndicatorStyle}
      >
        <StyledText className="text-blue-400 text-xs font-semibold">
          SCI
        </StyledText>
      </AnimatedView>

      {/* History */}
      <AnimatedView style={historyAnimatedStyle}>
        <StyledScrollView 
          className="max-h-16 mb-4"
          showsVerticalScrollIndicator={false}
        >
          {history.slice(0, 3).map((item, index) => (
            <Animated.View
              key={index}
              entering={withDelay(index * 100, withSpring({ damping: 15, stiffness: 300 }))}
            >
              <StyledText className={`
                text-right text-sm mb-1 font-mono
                ${isDark ? 'text-slate-400' : 'text-slate-600'}
              `}>
                {item}
              </StyledText>
            </Animated.View>
          ))}
        </StyledScrollView>
      </AnimatedView>

      {/* Main Display */}
      <AnimatedView 
        className="items-end justify-end min-h-16"
        style={displayAnimatedStyle}
      >
        <AnimatedText 
          className={`
            text-5xl font-light text-right font-mono
            ${isDark ? 'text-white' : 'text-slate-900'}
          `}
          style={textGlowStyle}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {formatDisplayValue(value)}
        </AnimatedText>
      </AnimatedView>

      {/* Subtle border gradient */}
      <StyledView className={`
        absolute inset-0 rounded-3xl border-2
        ${isDark ? 'border-slate-700' : 'border-slate-200'}
      `} />
    </StyledView>
  );
}