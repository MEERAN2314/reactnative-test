import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ModernCalculatorButton } from './modern-calculator-button';

export function ModernHistoryScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  // Colors
  const colors = {
    background: isDark ? '#0f172a' : '#f8fafc',
    cardBackground: isDark ? 'rgba(30, 41, 59, 0.4)' : 'rgba(255, 255, 255, 0.4)',
    text: isDark ? '#ffffff' : '#1f2937',
    textSecondary: isDark ? '#94a3b8' : '#6b7280',
    border: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
  };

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

  const scientificCount = mockHistory.filter(item => item.type === 'scientific').length;
  const basicCount = mockHistory.filter(item => item.type === 'basic').length;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Background Gradient */}
      <View style={StyleSheet.absoluteFill}>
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
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Animated.View 
          style={styles.headerContainer}
        >
          <View style={[styles.headerCard, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
            <Ionicons 
              name="time" 
              size={24} 
              color={colors.text} 
              style={{ marginRight: 8 }}
            />
            <Text style={[styles.headerText, { color: colors.text }]}>
              Calculation History
            </Text>
          </View>
        </Animated.View>

        {/* Action Buttons */}
        <Animated.View 
          style={styles.actionContainer}
        >
          <ModernCalculatorButton
            title="Clear All"
            onPress={clearHistory}
            type="function"
            style={styles.actionButton}
          />
          <ModernCalculatorButton
            title="Export"
            onPress={exportHistory}
            type="scientific"
            style={styles.actionButton}
          />
        </Animated.View>

        {/* Statistics Cards */}
        <Animated.View 
          style={styles.statsContainer}
        >
          <View style={[styles.statCard, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
            <View style={styles.statHeader}>
              <Ionicons name="calculator" size={20} color="#f59e0b" />
              <Text style={[styles.statTitle, { color: colors.text }]}>
                Basic
              </Text>
            </View>
            <Text style={[styles.statValue, { color: '#f59e0b' }]}>
              {basicCount}
            </Text>
          </View>

          <View style={[styles.statCard, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
            <View style={styles.statHeader}>
              <Ionicons name="flask" size={20} color="#3b82f6" />
              <Text style={[styles.statTitle, { color: colors.text }]}>
                Scientific
              </Text>
            </View>
            <Text style={[styles.statValue, { color: '#3b82f6' }]}>
              {scientificCount}
            </Text>
          </View>
        </Animated.View>

        {/* History List */}
        <Animated.View 
          style={[styles.historyCard, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}
        >
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Recent Calculations
          </Text>

          {mockHistory.length > 0 ? (
            mockHistory.map((item, index) => (
              <Animated.View
                key={index}
                style={[
                  styles.historyItem,
                  index < mockHistory.length - 1 && { borderBottomColor: colors.border, borderBottomWidth: 1 }
                ]}
              >
                <View style={styles.historyItemContent}>
                  <View style={[
                    styles.typeIcon,
                    { backgroundColor: item.type === 'scientific' ? 'rgba(59, 130, 246, 0.15)' : 'rgba(245, 158, 11, 0.15)' }
                  ]}>
                    <Ionicons 
                      name={getTypeIcon(item.type) as any} 
                      size={18} 
                      color={item.type === 'scientific' ? '#3b82f6' : '#f59e0b'} 
                    />
                  </View>
                  
                  <View style={styles.historyTextContainer}>
                    <Text style={[styles.historyExpression, { color: colors.text }]}>
                      {item.expression}
                    </Text>
                    <Text style={[styles.historyTimestamp, { color: colors.textSecondary }]}>
                      {item.timestamp}
                    </Text>
                  </View>
                </View>

                <Ionicons 
                  name="chevron-forward" 
                  size={16} 
                  color={colors.textSecondary} 
                />
              </Animated.View>
            ))
          ) : (
            <View style={styles.emptyContainer}>
              <Ionicons 
                name="calculator-outline" 
                size={64} 
                color={colors.textSecondary} 
              />
              <Text style={[styles.emptyTitle, { color: colors.text }]}>
                No calculations yet
              </Text>
              <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
                Your calculation history will appear here
              </Text>
            </View>
          )}
        </Animated.View>

        {/* Overall Statistics */}
        <Animated.View 
          style={[styles.overallStatsCard, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}
        >
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Overall Statistics
          </Text>
          
          <View style={styles.statRow}>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              Total Calculations:
            </Text>
            <Text style={[styles.statRowValue, { color: colors.text }]}>
              {mockHistory.length}
            </Text>
          </View>

          <View style={styles.statRow}>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              Most Used:
            </Text>
            <Text style={[
              styles.statRowValue, 
              { color: scientificCount > basicCount ? '#3b82f6' : '#f59e0b' }
            ]}>
              {scientificCount > basicCount ? 'Scientific' : 'Basic'}
            </Text>
          </View>

          <View style={styles.statRow}>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              Success Rate:
            </Text>
            <Text style={[styles.statRowValue, { color: '#10b981' }]}>
              100%
            </Text>
          </View>
        </Animated.View>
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
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  actionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 24,
  },
  actionButton: {
    width: 120,
    height: 48,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    marginHorizontal: 8,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statTitle: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  historyCard: {
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
    borderWidth: 1,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 24,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 8,
  },
  historyItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  typeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  historyTextContainer: {
    flex: 1,
  },
  historyExpression: {
    fontSize: 16,
    fontWeight: '500',
  },
  historyTimestamp: {
    fontSize: 12,
    marginTop: 4,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    textAlign: 'center',
  },
  overallStatsCard: {
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  statLabel: {
    fontSize: 16,
  },
  statRowValue: {
    fontSize: 16,
    fontWeight: '600',
  },
});