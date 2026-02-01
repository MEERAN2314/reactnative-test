import { LinearGradient } from 'expo-linear-gradient';
import { styled } from 'nativewind';
import React, { useEffect } from 'react';
import { Dimensions, ScrollView, useColorScheme, View } from 'react-native';
import Animated, {
    BounceIn,
    FadeIn,
    interpolate,
    SlideInLeft,
    SlideInRight,
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withSpring,
    withTiming
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useCalculator } from '@/hooks/use-calculator';
import { EnhancedCalculatorButton } from './enhanced-calculator-button';
import { EnhancedCalculatorDisplay } from './enhanced-calculator-display';

const StyledView = styled(View);
const StyledScrollView = styled(ScrollView);
const AnimatedView = Animated.createAnimatedComponent(StyledView);
const AnimatedSafeAreaView = Animated.createAnimatedComponent(SafeAreaView);

const { width, height } = Dimensions.get('window');

export function EnhancedCalculatorScreen() {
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
    height: interpolate(layoutTransition.value, [0, 1], [0, 200]),
    opacity: layoutTransition.value,
    transform: [
      { translateX: interpolate(layoutTransition.value, [0, 1], [-width, 0]) }
    ],
  }));

  const renderButtonRow = (row: any[], rowIndex: number, isScientific = false) => (
    <AnimatedView
      key={`${isScientific ? 'sci' : 'basic'}-${rowIndex}`}
      className="flex-row justify-around items-center mb-3 px-2"
      entering={BounceIn.delay(rowIndex * 100)}
    >
      {row.map((button, index) => (
        <EnhancedCalculatorButton
          key={`${button.title}-${index}`}
          title={button.title}
          onPress={button.onPress}
          type={button.type}
          size={button.size}
          className={button.size === 'large' ? 'mr-20' : ''}
        />
      ))}
    </AnimatedView>
  );

  return (
    <AnimatedSafeAreaView 
      className={`flex-1 ${isDark ? 'bg-slate-900' : 'bg-gray-50'}`}
      entering={FadeIn.duration(1000)}
    >
      {/* Background Gradient */}
      <AnimatedView 
        className="absolute inset-0"
        style={backgroundStyle}
      >
        <LinearGradient
          colors={
            isDark 
              ? ['#0f172a', '#1e293b', '#334155']
              : ['#f8fafc', '#e2e8f0', '#cbd5e1']
          }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          className="flex-1"
        />
      </AnimatedView>

      <StyledScrollView 
        className="flex-1 px-6 pt-4"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Header */}
        <AnimatedView 
          className="items-center mb-6"
          entering={SlideInRight.delay(200)}
        >
          <StyledView className={`
            px-6 py-3 rounded-2xl
            ${isDark ? 'bg-slate-800/50' : 'bg-white/50'}
            backdrop-blur-sm
          `}>
            <Animated.Text className={`
              text-2xl font-bold text-center
              ${isDark ? 'text-white' : 'text-slate-900'}
            `}>
              Scientific Calculator
            </Animated.Text>
          </StyledView>
        </AnimatedView>

        {/* Display */}
        <AnimatedView entering={SlideInLeft.delay(400)}>
          <EnhancedCalculatorDisplay
            value={state.display}
            history={state.history}
            isScientificMode={state.isScientificMode}
            memory={state.memory}
          />
        </AnimatedView>

        {/* Mode Toggle */}
        <AnimatedView 
          className="items-center mb-6"
          entering={BounceIn.delay(600)}
        >
          <EnhancedCalculatorButton
            title={state.isScientificMode ? "Basic Mode" : "Scientific Mode"}
            onPress={toggleScientificMode}
            type="function"
            className="w-40 h-12"
          />
        </AnimatedView>

        {/* Scientific Functions */}
        {state.isScientificMode && (
          <AnimatedView 
            className="mb-6 overflow-hidden"
            style={scientificSectionStyle}
          >
            <StyledView className={`
              p-4 rounded-2xl
              ${isDark ? 'bg-slate-800/30' : 'bg-white/30'}
              backdrop-blur-sm
            `}>
              <Animated.Text className={`
                text-lg font-semibold text-center mb-4
                ${isDark ? 'text-slate-300' : 'text-slate-700'}
              `}>
                Scientific Functions
              </Animated.Text>
              {scientificButtons.map((row, index) => renderButtonRow(row, index, true))}
            </StyledView>
          </AnimatedView>
        )}

        {/* Basic Calculator */}
        <AnimatedView style={buttonGridStyle}>
          <StyledView className={`
            p-4 rounded-2xl
            ${isDark ? 'bg-slate-800/30' : 'bg-white/30'}
            backdrop-blur-sm
          `}>
            {!state.isScientificMode && (
              <Animated.Text className={`
                text-lg font-semibold text-center mb-4
                ${isDark ? 'text-slate-300' : 'text-slate-700'}
              `}>
                Calculator
              </Animated.Text>
            )}
            {basicButtons.map((row, index) => renderButtonRow(row, index))}
          </StyledView>
        </AnimatedView>

        {/* Memory Status */}
        {state.memory !== 0 && (
          <AnimatedView 
            className={`
              mt-6 p-4 rounded-2xl items-center
              ${isDark ? 'bg-green-900/20' : 'bg-green-100/50'}
              backdrop-blur-sm
            `}
            entering={SlideInRight.delay(800)}
          >
            <Animated.Text className={`
              text-lg font-semibold
              ${isDark ? 'text-green-400' : 'text-green-700'}
            `}>
              Memory: {state.memory}
            </Animated.Text>
          </AnimatedView>
        )}
      </StyledScrollView>
    </AnimatedSafeAreaView>
  );
}