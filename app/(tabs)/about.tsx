import React from 'react';
import { View, Text, ScrollView, StyleSheet, Linking, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function AboutScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>AI Sustainability Impact Prediction</Text>
        <Text style={styles.version}>Version 1.0.0</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>How It Works</Text>
        <Text style={styles.text}>
          This app uses AI to predict the impact of sustainability projects based on historical meter readings and project data.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>AI Models</Text>
        <Text style={styles.bullet}>• Baseline Model: Linear regression on pre-project data</Text>
        <Text style={styles.bullet}>• Impact Model: Time-series analysis with exponential smoothing</Text>
        <Text style={styles.bullet}>• Confidence Score: Based on data quality and consistency</Text>
        <Text style={styles.bullet}>• Seasonality Adjustment: Accounts for monthly patterns</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Data Requirements</Text>
        <Text style={styles.text}>
          Minimum 3 months of post-intervention data required for reliable predictions. 
          Predictions improve significantly with more data (6-12 months recommended).
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Key Metrics</Text>
        <Text style={styles.bullet}>• Energy Usage (kWh/month)</Text>
        <Text style={styles.bullet}>• CO₂e Emissions (metric tons)</Text>
        <Text style={styles.bullet}>• Cost Savings (South African Rand)</Text>
        <Text style={styles.bullet}>• Occupancy Data (optional)</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>For Universities</Text>
        <Text style={styles.text}>
          This tool helps track progress toward sustainability targets, identify at-risk projects early, 
          and generate evidence-based reports for DHET submissions and management reviews.
        </Text>
      </View>

      <TouchableOpacity 
        style={styles.linkButton}
        onPress={() => Linking.openURL('https://reactnative.dev')}
      >
        <Ionicons name="logo-github" size={20} color="#fff" />
        <Text style={styles.linkText}>View Documentation →</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2025 Sustainability Tracker</Text>
        <Text style={styles.footerSubtext}>Built with React Native & Spring Boot</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#2c3e50',
    padding: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
  },
  version: {
    fontSize: 14,
    color: '#bdc3c7',
  },
  section: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
  },
  text: {
    fontSize: 14,
    color: '#7f8c8d',
    lineHeight: 20,
  },
  bullet: {
    fontSize: 14,
    color: '#7f8c8d',
    lineHeight: 24,
    marginLeft: 8,
  },
  linkButton: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
    backgroundColor: '#3498db',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  linkText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    padding: 24,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#95a5a6',
  },
  footerSubtext: {
    fontSize: 11,
    color: '#bdc3c7',
    marginTop: 4,
  },
});