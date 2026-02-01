import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native';
import Animated, {
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withSpring,
    withTiming
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useCalculator } from '@/hooks/use-calculator';
import { ModernCalculatorButton } from './modern-calculator-button';
import { ModernCalculatorDisplay } from './modern-calculator-display';

const { width, height } = Dimensions.get('window');

export function ModernCalculatorScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const {
    state,
    inputNumber,
    inputDecimal,
    clear,
    performCalculation,
    performScientificFunction,
    toggleScientificMode,
    memoryStore,
    memoryRecall,
    memoryClear,
    toggleSign,
    percentage,
  } = useCalculator();

  // Animated values for layout transitions
  const layoutTransition = useSharedValue(0);
  const backgroundGradient = useSharedValue(0);
  const buttonGridOpacity = useSharedValue(0);

  // Colors
  const colors = {
    background: isDark ? '#0f172a' : '#f8fafc',
    cardBackground: isDark ? 'rgba(30, 41, 59, 0.4)' : 'rgba(255, 255, 255, 0.4)',
    text: isDark ? '#ffffff' : '#1f2937',
    textSecondary: isDark ? '#94a3b8' : '#6b7280',
  };

  useEffect(() => {
    // Initial animation sequence
    layoutTransition.value = withDelay(300, withSpring(1, { damping: 20, stiffness: 100 }));
    backgroundGradient.value = withTiming(1, { duration: 1000 });
    buttonGridOpacity.value = withDelay(500, withTiming(1, { duration: 800 }));
  }, []);

  // Scientific mode transition
  useEffect(() => {
    layoutTransition.value = withSpring(state.isScientificMode ? 1 : 0, {
      damping: 15,
      stiffness: 200,
    });
  }, [state.isScientificMode]);

  // Button configurations
  const basicButtons = [
    [
      { title: 'C', onPress: clear, type: 'function' as const },
      { title: '±', onPress: toggleSign, type: 'function' as const },
      { title: '%', onPress: percentage, type: 'function' as const },
      { title: '÷', onPress: () => performCalculation('÷'), type: 'operator' as const },
    ],
    [
      { title: '7', onPress: () => inputNumber('7') },
      { title: '8', onPress: () => inputNumber('8') },
      { title: '9', onPress: () => inputNumber('9') },
      { title: '×', onPress: () => performCalculation('×'), type: 'operator' as const },
    ],
    [
      { title: '4', onPress: () => inputNumber('4') },
      { title: '5', onPress: () => inputNumber('5') },
      { title: '6', onPress: () => inputNumber('6') },
      { title: '-', onPress: () => performCalculation('-'), type: 'operator' as const },
    ],
    [
      { title: '1', onPress: () => inputNumber('1') },
      { title: '2', onPress: () => inputNumber('2') },
      { title: '3', onPress: () => inputNumber('3') },
      { title: '+', onPress: () => performCalculation('+'), type: 'operator' as const },
    ],
    [
      { title: '0', onPress: () => inputNumber('0'), size: 'large' as const },
      { title: '.', onPress: inputDecimal },
      { title: '=', onPress: () => performCalculation(), type: 'operator' as const },
    ],
  ];

  const scientificButtons = [
    [
      { title: 'sin', onPress: () => performScientificFunction('sin'), type: 'scientific' as const },
      { title: 'cos', onPress: () => performScientificFunction('cos'), type: 'scientific' as const },
      { title: 'tan', onPress: () => performScientificFunction('tan'), type: 'scientific' as const },
      { title: 'ln', onPress: () => performScientificFunction('ln'), type: 'scientific' as const },
    ],
    [
      { title: 'log', onPress: () => performScientificFunction('log'), type: 'scientific' as const },
      { title: '√', onPress: () => performScientificFunction('√'), type: 'scientific' as const },
      { title: 'x²', onPress: () => performScientificFunction('x²'), type: 'scientific' as const },
      { title: '^', onPress: () => performCalculation('^'), type: 'scientific' as const },
    ],
    [
      { title: '1/x', onPress: () => performScientificFunction('1/x'), type: 'scientific' as const },
      { title: '!', onPress: () => performScientificFunction('!'), type: 'scientific' as const },
      { title: 'π', onPress: () => performScientificFunction('π'), type: 'scientific' as const },
      { title: 'e', onPress: () => performScientificFunction('e'), type: 'scientific' as const },
    ],
    [
      { title: 'MS', onPress: memoryStore, type: 'function' as const },
      { title: 'MR', onPress: memoryRecall, type: 'function' as const },
      { title: 'MC', onPress: memoryClear, type: 'function' as const },
      { title: 'RAD', onPress: () => {}, type: 'function' as const },
    ],
  ];

  // Animation styles
  const backgroundStyle = useAnimatedStyle(() => ({
    opacity: backgroundGradient.value,
  }));

  const buttonGridStyle = useAnimatedStyle(() => ({
    opacity: buttonGridOpacity.value,
    transform: [
      { translateY: interpolate(buttonGridOpacity.value, [0, 1], [50, 0]) }
    ],
  }));

  const scientificSectionStyle = useAnimatedStyle(() => ({
    height: interpolate(layoutTransition.value, [0, 1], [0, 220]),
    opacity: layoutTransition.value,
    transform: [
      { translateX: interpolate(layoutTransition.value, [0, 1], [-width, 0]) }
    ],
  }));

  const renderButtonRow = (row: any[], rowIndex: number, isScientific = false) => (
    <Animated.View
      key={`${isScientific ? 'sci' : 'basic'}-${rowIndex}`}
      style={styles.buttonRow}
    >
      {row.map((button, index) => (
        <ModernCalculatorButton
          key={`${button.title}-${index}`}
          title={button.title}
          onPress={button.onPress}
          type={button.type}
          size={button.size}
          style={button.size === 'large' ? { marginRight: 80 } : undefined}
        />
      ))}
    </Animated.View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Background Gradient */}
      <Animated.View style={[StyleSheet.absoluteFill, backgroundStyle]}>
        <LinearGradient
          colors={
            isDark 
              ? ['#0f172a', '#1e293b', '#334155']
              : ['#f8fafc', '#e2e8f0', '#cbd5e1']
          }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Animated.View 
          style={styles.headerContainer}
        >
          <View style={[styles.headerCard, { backgroundColor: colors.cardBackground }]}>
            <Text style={[styles.headerText, { color: colors.text }]}>
              Scientific Calculator
            </Text>
          </View>
        </Animated.View>

        {/* Display */}
        <Animated.View>
          <ModernCalculatorDisplay
            value={state.display}
            history={state.history}
            isScientificMode={state.isScientificMode}
            memory={state.memory}
          />
        </Animated.View>

        {/* Mode Toggle */}
        <Animated.View 
          style={styles.toggleContainer}
        >
          <ModernCalculatorButton
            title={state.isScientificMode ? "Basic Mode" : "Scientific Mode"}
            onPress={toggleScientificMode}
            type="function"
            style={styles.toggleButton}
          />
        </Animated.View>

        {/* Scientific Functions */}
        {state.isScientificMode && (
          <Animated.View 
            style={[styles.scientificSection, scientificSectionStyle]}
          >
            <View style={[styles.sectionCard, { backgroundColor: colors.cardBackground }]}>
              <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
                Scientific Functions
              </Text>
              {scientificButtons.map((row, index) => renderButtonRow(row, index, true))}
            </View>
          </Animated.View>
        )}

        {/* Basic Calculator */}
        <Animated.View style={buttonGridStyle}>
          <View style={[styles.sectionCard, { backgroundColor: colors.cardBackground }]}>
            {!state.isScientificMode && (
              <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
                Calculator
              </Text>
            )}
            {basicButtons.map((row, index) => renderButtonRow(row, index))}
          </View>
        </Animated.View>

        {/* Memory Status */}
        {state.memory !== 0 && (
          <Animated.View 
            style={[styles.memoryCard, { backgroundColor: 'rgba(16, 185, 129, 0.15)' }]}
          >
            <Text style={[styles.memoryText, { color: '#10b981' }]}>
              Memory: {state.memory}
            </Text>
          </Animated.View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 40,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  headerCard: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  toggleContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  toggleButton: {
    width: 160,
    height: 48,
  },
  scientificSection: {
    marginBottom: 24,
    overflow: 'hidden',
  },
  sectionCard: {
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 8,
  },
  memoryCard: {
    marginTop: 24,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.3)',
  },
  memoryText: {
    fontSize: 18,
    fontWeight: '600',
  },
});