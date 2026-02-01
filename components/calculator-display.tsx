import { useThemeColor } from '@/hooks/use-theme-color';
import React, { useEffect } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring
} from 'react-native-reanimated';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

interface CalculatorDisplayProps {
  value: string;
  history: string[];
  isScientificMode: boolean;
}

export function CalculatorDisplay({ value, history, isScientificMode }: CalculatorDisplayProps) {
  const displayBg = useThemeColor({}, 'displayBg');
  const displayText = useThemeColor({}, 'displayText');
  const shadowColor = useThemeColor({}, 'shadow');
  
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  // Animate when value changes
  useEffect(() => {
    scale.value = withSpring(1.05, {
      damping: 15,
      stiffness: 300,
    }, () => {
      scale.value = withSpring(1, {
        damping: 15,
        stiffness: 300,
      });
    });
  }, [value]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
      opacity: opacity.value,
    };
  });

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
    <ThemedView style={[styles.container, { backgroundColor: displayBg, shadowColor }]}>
      {/* History */}
      {history.length > 0 && (
        <ScrollView 
          style={styles.historyContainer}
          showsVerticalScrollIndicator={false}
        >
          {history.slice(0, 3).map((item, index) => (
            <ThemedText 
              key={index} 
              style={[styles.historyText, { color: displayText, opacity: 0.6 }]}
            >
              {item}
            </ThemedText>
          ))}
        </ScrollView>
      )}
      
      {/* Main Display */}
      <Animated.View style={[styles.displayContainer, animatedStyle]}>
        <ThemedText 
          style={[styles.displayText, { color: displayText }]}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {formatDisplayValue(value)}
        </ThemedText>
      </Animated.View>
      
      {/* Scientific Mode Indicator */}
      {isScientificMode && (
        <ThemedView style={styles.modeIndicator}>
          <ThemedText style={[styles.modeText, { color: displayText }]}>
            SCI
          </ThemedText>
        </ThemedView>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    minHeight: 120,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  historyContainer: {
    maxHeight: 60,
    marginBottom: 10,
  },
  historyText: {
    fontSize: 14,
    textAlign: 'right',
    marginBottom: 2,
  },
  displayContainer: {
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    minHeight: 60,
  },
  displayText: {
    fontSize: 48,
    fontWeight: '300',
    textAlign: 'right',
  },
  modeIndicator: {
    position: 'absolute',
    top: 10,
    left: 20,
    backgroundColor: 'rgba(0, 122, 255, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  modeText: {
    fontSize: 12,
    fontWeight: '600',
  },
});