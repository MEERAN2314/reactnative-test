import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect } from 'react';
import { ScrollView, StyleSheet, Text, useColorScheme } from 'react-native';
import Animated, {
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withSequence,
    withSpring,
    withTiming,
} from 'react-native-reanimated';

interface ModernCalculatorDisplayProps {
  value: string;
  history: string[];
  isScientificMode: boolean;
  memory?: number;
}

export function ModernCalculatorDisplay({ 
  value, 
  history, 
  isScientificMode,
  memory = 0 
}: ModernCalculatorDisplayProps) {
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

  // Colors
  const colors = {
    background: isDark ? '#1e293b' : '#ffffff',
    text: isDark ? '#ffffff' : '#1f2937',
    textSecondary: isDark ? '#94a3b8' : '#6b7280',
    border: isDark ? '#334155' : '#e5e7eb',
    shadow: isDark ? '#000000' : '#000000',
    glow: isDark ? '#3b82f6' : '#1d4ed8',
  };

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
  const containerStyle = useAnimatedStyle(() => ({
    backgroundColor: colors.background,
    borderColor: colors.border,
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: interpolate(displayScale.value, [1, 1.05], [4, 8]),
    },
    shadowOpacity: 0.15,
    shadowRadius: interpolate(displayScale.value, [1, 1.05], [8, 12]),
    elevation: interpolate(displayScale.value, [1, 1.05], [8, 12]),
  }));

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

  const textGlowStyle = useAnimatedStyle(() => ({
    textShadowColor: colors.glow,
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
    <Animated.View style={[styles.container, containerStyle]}>
      {/* Background gradient overlay */}
      <LinearGradient
        colors={
          isDark 
            ? ['rgba(59, 130, 246, 0.05)', 'rgba(59, 130, 246, 0.02)', 'transparent']
            : ['rgba(59, 130, 246, 0.03)', 'rgba(59, 130, 246, 0.01)', 'transparent']
        }
        style={StyleSheet.absoluteFill}
      />
      
      {/* Memory Indicator */}
      <Animated.View style={[styles.memoryIndicator, memoryIndicatorStyle]}>
        <Text style={[styles.memoryText, { color: '#10b981' }]}>
          M: {memory}
        </Text>
      </Animated.View>

      {/* Scientific Mode Indicator */}
      <Animated.View style={[styles.modeIndicator, modeIndicatorStyle]}>
        <Text style={[styles.modeText, { color: '#3b82f6' }]}>
          SCI
        </Text>
      </Animated.View>

      {/* History */}
      <Animated.View style={historyAnimatedStyle}>
        <ScrollView 
          style={styles.historyContainer}
          showsVerticalScrollIndicator={false}
        >
          {history.slice(0, 3).map((item, index) => (
            <Animated.View
              key={index}
            >
              <Text style={[styles.historyText, { color: colors.textSecondary }]}>
                {item}
              </Text>
            </Animated.View>
          ))}
        </ScrollView>
      </Animated.View>

      {/* Main Display */}
      <Animated.View style={[styles.displayContainer, displayAnimatedStyle]}>
        <Animated.Text 
          style={[
            styles.displayText, 
            { color: colors.text },
            textGlowStyle
          ]}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {formatDisplayValue(value)}
        </Animated.Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
    minHeight: 140,
    borderWidth: 1,
    position: 'relative',
  },
  memoryIndicator: {
    position: 'absolute',
    top: 16,
    left: 24,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
  },
  memoryText: {
    fontSize: 12,
    fontWeight: '600',
  },
  modeIndicator: {
    position: 'absolute',
    top: 16,
    right: 24,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
  },
  modeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  historyContainer: {
    maxHeight: 60,
    marginBottom: 16,
  },
  historyText: {
    fontSize: 14,
    textAlign: 'right',
    marginBottom: 4,
  },
  displayContainer: {
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    minHeight: 60,
  },
  displayText: {
    fontSize: 48,
    fontWeight: '300',
    textAlign: 'right',
  },
});