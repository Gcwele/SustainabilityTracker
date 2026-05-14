import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { formatCurrency, calculateProgress, getCategoryColor } from '../../utils/helpers';

interface Project {
  id: number;
  name: string;
  category: string;
  baselineKwh: number;
  targetKwh: number;
  budget: number;
  budgetUsed: number;
}

interface ProjectCardProps {
  project: Project;
  onPress: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onPress }) => {
  const progress = calculateProgress(project.budgetUsed, project.budget);
  const categoryColor = getCategoryColor(project.category);
  const reduction = ((project.baselineKwh - project.targetKwh) / project.baselineKwh * 100).toFixed(0);

  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(project)} activeOpacity={0.7}>
      <View style={styles.header}>
        <View>
          <Text style={styles.name}>{project.name}</Text>
          <View style={[styles.categoryDot, { backgroundColor: categoryColor }]} />
        </View>
        <Text style={styles.reduction}>{reduction}% target</Text>
      </View>
      
      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{project.baselineKwh}</Text>
          <Text style={styles.statLabel}>Baseline</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{project.targetKwh}</Text>
          <Text style={styles.statLabel}>Target</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{formatCurrency(project.budget)}</Text>
          <Text style={styles.statLabel}>Budget</Text>
        </View>
      </View>
      
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
        <Text style={styles.progressText}>{progress}% of budget used</Text>
      </View>
    </TouchableOpacity>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 6,
  },
  categoryDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  reduction: {
    fontSize: 13,
    fontWeight: '500',
    color: '#1a5f7a',
    backgroundColor: '#e0f2fe',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
  },
  statLabel: {
    fontSize: 11,
    color: '#94a3b8',
    marginTop: 2,
  },
  progressContainer: {
    marginTop: 4,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#e2e8f0',
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 6,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#1a5f7a',
    borderRadius: 2,
  },
  progressText: {
    fontSize: 11,
    color: '#94a3b8',
  },
});