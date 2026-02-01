import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { styled } from 'nativewind';
import React from 'react';
import { Alert, ScrollView, useColorScheme, View } from 'react-native';
import Animated, {
    BounceIn,
    FadeIn,
    SlideInLeft,
    SlideInRight
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EnhancedCalculatorButton } from './enhanced-calculator-button';

const StyledView = styled(View);
const StyledScrollView = styled(ScrollView);
const AnimatedView = Animated.createAnimatedComponent(StyledView);
const AnimatedSafeAreaView = Animated.createAnimatedComponent(SafeAreaView);

export function EnhancedHistoryScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  // Mock history data with more detailed information
  const mockHistory = [
    { expression: '25 × 4 = 100', type: 'basic', timestamp: '2 min ago' },
    { expression: 'sin(30°) = 0.5', type: 'scientific', timestamp: '5 min ago' },
    { expression: '√16 = 4', type: 'scientific', timestamp: '8 min ago' },
    { expression: '10 + 5 = 15', type: 'basic', timestamp: '12 min ago' },
    { expression: '100 ÷ 4 = 25', type: 'basic', timestamp: '15 min ago' },
    { expression: 'cos(60°) = 0.5', type: 'scientific', timestamp: '18 min ago' },
    { expression: '2³ = 8', type: 'scientific', timestamp: '22 min ago' },
    { expression: 'ln(e) = 1', type: 'scientific', timestamp: '25 min ago' },
    { expression: '9! = 362880', type: 'scientific', timestamp: '28 min ago' },
    { expression: 'π × 2 = 6.283', type: 'scientific', timestamp: '30 min ago' },
  ];

  const clearHistory = () => {
    Alert.alert(
      'Clear History',
      'Are you sure you want to clear all calculation history?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', style: 'destructive', onPress: () => {} },
      ]
    );
  };

  const exportHistory = () => {
    Alert.alert(
      'Export History',
      'History will be exported to your device.',
      [{ text: 'OK' }]
    );
  };

  const getTypeIcon = (type: string) => {
    return type === 'scientific' ? 'flask' : 'calculator';
  };

  const getTypeColor = (type: string) => {
    return type === 'scientific' ? 'text-blue-400' : 'text-amber-400';
  };

  const scientificCount = mockHistory.filter(item => item.type === 'scientific').length;
  const basicCount = mockHistory.filter(item => item.type === 'basic').length;

  return (
    <AnimatedSafeAreaView 
      className={`flex-1 ${isDark ? 'bg-slate-900' : 'bg-gray-50'}`}
      entering={FadeIn.duration(1000)}
    >
      {/* Background Gradient */}
      <StyledView className="absolute inset-0">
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
      </StyledView>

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
            px-6 py-3 rounded-2xl flex-row items-center
            ${isDark ? 'bg-slate-800/50' : 'bg-white/50'}
            backdrop-blur-sm
          `}>
            <Ionicons 
              name="time" 
              size={24} 
              color={isDark ? '#e2e8f0' : '#334155'} 
              style={{ marginRight: 8 }}
            />
            <Animated.Text className={`
              text-2xl font-bold
              ${isDark ? 'text-white' : 'text-slate-900'}
            `}>
              Calculation History
            </Animated.Text>
          </StyledView>
        </AnimatedView>

        {/* Action Buttons */}
        <AnimatedView 
          className="flex-row justify-around mb-6"
          entering={SlideInLeft.delay(400)}
        >
          <EnhancedCalculatorButton
            title="Clear All"
            onPress={clearHistory}
            type="function"
            className="w-28 h-12"
          />
          <EnhancedCalculatorButton
            title="Export"
            onPress={exportHistory}
            type="scientific"
            className="w-28 h-12"
          />
        </AnimatedView>

        {/* Statistics Cards */}
        <AnimatedView 
          className="flex-row justify-between mb-6"
          entering={BounceIn.delay(600)}
        >
          <StyledView className={`
            flex-1 mr-2 p-4 rounded-2xl
            ${isDark ? 'bg-slate-800/30' : 'bg-white/30'}
            backdrop-blur-sm
          `}>
            <StyledView className="flex-row items-center justify-center mb-2">
              <Ionicons name="calculator" size={20} color="#f59e0b" />
              <Animated.Text className={`
                ml-2 text-lg font-semibold
                ${isDark ? 'text-white' : 'text-slate-900'}
              `}>
                Basic
              </Animated.Text>
            </StyledView>
            <Animated.Text className={`
              text-2xl font-bold text-center text-amber-500
            `}>
              {basicCount}
            </Animated.Text>
          </StyledView>

          <StyledView className={`
            flex-1 ml-2 p-4 rounded-2xl
            ${isDark ? 'bg-slate-800/30' : 'bg-white/30'}
            backdrop-blur-sm
          `}>
            <StyledView className="flex-row items-center justify-center mb-2">
              <Ionicons name="flask" size={20} color="#3b82f6" />
              <Animated.Text className={`
                ml-2 text-lg font-semibold
                ${isDark ? 'text-white' : 'text-slate-900'}
              `}>
                Scientific
              </Animated.Text>
            </StyledView>
            <Animated.Text className={`
              text-2xl font-bold text-center text-blue-500
            `}>
              {scientificCount}
            </Animated.Text>
          </StyledView>
        </AnimatedView>

        {/* History List */}
        <AnimatedView 
          className={`
            rounded-3xl p-6 mb-6
            ${isDark ? 'bg-slate-800/30' : 'bg-white/30'}
            backdrop-blur-sm
          `}
          entering={FadeIn.delay(800)}
        >
          <Animated.Text className={`
            text-xl font-semibold text-center mb-6
            ${isDark ? 'text-white' : 'text-slate-900'}
          `}>
            Recent Calculations
          </Animated.Text>

          {mockHistory.length > 0 ? (
            mockHistory.map((item, index) => (
              <AnimatedView
                key={index}
                className={`
                  flex-row items-center justify-between py-4 px-2
                  ${index < mockHistory.length - 1 ? 'border-b border-slate-300/20' : ''}
                `}
                entering={FadeIn.delay(900 + index * 100)}
              >
                <StyledView className="flex-row items-center flex-1">
                  <StyledView className={`
                    w-10 h-10 rounded-full items-center justify-center mr-3
                    ${item.type === 'scientific' ? 'bg-blue-500/20' : 'bg-amber-500/20'}
                  `}>
                    <Ionicons 
                      name={getTypeIcon(item.type) as any} 
                      size={18} 
                      color={item.type === 'scientific' ? '#3b82f6' : '#f59e0b'} 
                    />
                  </StyledView>
                  
                  <StyledView className="flex-1">
                    <Animated.Text className={`
                      text-lg font-mono font-medium
                      ${isDark ? 'text-white' : 'text-slate-900'}
                    `}>
                      {item.expression}
                    </Animated.Text>
                    <Animated.Text className={`
                      text-sm mt-1
                      ${isDark ? 'text-slate-400' : 'text-slate-600'}
                    `}>
                      {item.timestamp}
                    </Animated.Text>
                  </StyledView>
                </StyledView>

                <Ionicons 
                  name="chevron-forward" 
                  size={16} 
                  color={isDark ? '#64748b' : '#94a3b8'} 
                />
              </AnimatedView>
            ))
          ) : (
            <StyledView className="items-center py-12">
              <Ionicons 
                name="calculator-outline" 
                size={64} 
                color={isDark ? '#475569' : '#94a3b8'} 
              />
              <Animated.Text className={`
                text-xl font-semibold mt-4 mb-2
                ${isDark ? 'text-slate-300' : 'text-slate-700'}
              `}>
                No calculations yet
              </Animated.Text>
              <Animated.Text className={`
                text-center
                ${isDark ? 'text-slate-400' : 'text-slate-600'}
              `}>
                Your calculation history will appear here
              </Animated.Text>
            </StyledView>
          )}
        </AnimatedView>

        {/* Total Statistics */}
        <AnimatedView 
          className={`
            rounded-3xl p-6
            ${isDark ? 'bg-gradient-to-r from-slate-800/30 to-slate-700/30' : 'bg-gradient-to-r from-white/30 to-gray-100/30'}
            backdrop-blur-sm
          `}
          entering={SlideInRight.delay(1200)}
        >
          <Animated.Text className={`
            text-xl font-semibold text-center mb-4
            ${isDark ? 'text-white' : 'text-slate-900'}
          `}>
            Overall Statistics
          </Animated.Text>
          
          <StyledView className="flex-row justify-between items-center py-3">
            <Animated.Text className={`
              text-lg
              ${isDark ? 'text-slate-300' : 'text-slate-700'}
            `}>
              Total Calculations:
            </Animated.Text>
            <Animated.Text className={`
              text-lg font-bold
              ${isDark ? 'text-white' : 'text-slate-900'}
            `}>
              {mockHistory.length}
            </Animated.Text>
          </StyledView>

          <StyledView className="flex-row justify-between items-center py-3">
            <Animated.Text className={`
              text-lg
              ${isDark ? 'text-slate-300' : 'text-slate-700'}
            `}>
              Most Used:
            </Animated.Text>
            <Animated.Text className={`
              text-lg font-bold
              ${scientificCount > basicCount ? 'text-blue-500' : 'text-amber-500'}
            `}>
              {scientificCount > basicCount ? 'Scientific' : 'Basic'}
            </Animated.Text>
          </StyledView>

          <StyledView className="flex-row justify-between items-center py-3">
            <Animated.Text className={`
              text-lg
              ${isDark ? 'text-slate-300' : 'text-slate-700'}
            `}>
              Success Rate:
            </Animated.Text>
            <Animated.Text className={`
              text-lg font-bold text-green-500
            `}>
              100%
            </Animated.Text>
          </StyledView>
        </AnimatedView>
      </StyledScrollView>
    </AnimatedSafeAreaView>
  );
}