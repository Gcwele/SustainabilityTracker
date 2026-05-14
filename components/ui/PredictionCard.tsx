import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { formatCurrency, formatNumber } from '../../utils/helpers';

interface PredictionData {
  months: number;
  predictedKwh: number;
  kwhSaved: number;
  co2eAvoided: number;
  costSaved: number;
  percentVsBaseline: number;
}

interface PredictionCardProps {
  months: number;
  data: PredictionData;
}

export const PredictionCard: React.FC<PredictionCardProps> = ({ months, data }) => {
  if (!data) return null;

  const getMonthLabel = () => {
    if (months === 3) return 'Next 3 Months';
    if (months === 6) return 'Next 6 Months';
    return 'Next 12 Months';
  };

  const isSavingsPositive = data.kwhSaved > 0;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{getMonthLabel()}</Text>
      
      {/* Current Usage */}
      <View style={styles.row}>
        <Text style={styles.label}>Projected usage</Text>
        <Text style={styles.value}>{formatNumber(data.predictedKwh)} kWh</Text>
      </View>
      
      {/* SAVINGS - Made prominent */}
      <View style={styles.savingsSection}>
        <View style={styles.savingsHeader}>
          <Text style={styles.savingsLabel}>📉 You will save</Text>
        </View>
        <View style={styles.savingsGrid}>
          <View style={styles.savingsItem}>
            <Text style={styles.savingsValue}>{formatNumber(data.kwhSaved)}</Text>
            <Text style={styles.savingsUnit}>kWh</Text>
            <Text style={styles.savingsDesc}>energy</Text>
          </View>
          <View style={styles.savingsItem}>
            <Text style={styles.savingsValue}>{formatCurrency(data.costSaved)}</Text>
            <Text style={styles.savingsUnit}>ZAR</Text>
            <Text style={styles.savingsDesc}>money</Text>
          </View>
          <View style={styles.savingsItem}>
            <Text style={styles.savingsValue}>{formatNumber(data.co2eAvoided)}</Text>
            <Text style={styles.savingsUnit}>tons</Text>
            <Text style={styles.savingsDesc}>CO₂</Text>
          </View>
        </View>
      </View>
      
      {/* vs Baseline */}
      <View style={styles.baselineRow}>
        <Text style={styles.baselineLabel}>vs baseline</Text>
        <Text style={[styles.baselineValue, { color: '#10b981' }]}>
          {Math.abs(data.percentVsBaseline)}% reduction
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  label: {
    fontSize: 14,
    color: '#64748b',
  },
  value: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1e293b',
  },
  savingsSection: {
    backgroundColor: '#ecfdf5',
    borderRadius: 10,
    padding: 12,
    marginVertical: 12,
  },
  savingsHeader: {
    marginBottom: 12,
  },
  savingsLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#059669',
  },
  savingsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  savingsItem: {
    alignItems: 'center',
  },
  savingsValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#065f46',
  },
  savingsUnit: {
    fontSize: 11,
    color: '#059669',
    marginTop: 2,
  },
  savingsDesc: {
    fontSize: 10,
    color: '#6b7280',
    marginTop: 2,
  },
  baselineRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
  },
  baselineLabel: {
    fontSize: 12,
    color: '#64748b',
  },
  baselineValue: {
    fontSize: 13,
    fontWeight: '500',
  },
});