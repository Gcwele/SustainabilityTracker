import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
  Modal,
} from 'react-native';
import { router } from 'expo-router';
import { createProject, bulkUploadReadings } from '../../api/sustainabilityApi';
import { CSVFileUploader } from '../../components/ui/CSVFileUploader';
import { Ionicons } from '@expo/vector-icons';
import { parseCSVtoReadings } from '../../utils/helpers';

export default function AddProjectScreen() {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Energy Efficiency');
  const [baselineKwh, setBaselineKwh] = useState('');
  const [targetKwh, setTargetKwh] = useState('');
  const [budget, setBudget] = useState('');
  const [startDate, setStartDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [csvReadings, setCsvReadings] = useState<any[]>([]);
  const [showCsvModal, setShowCsvModal] = useState(false);
  const [csvText, setCsvText] = useState('');

  const categories = [
    'Energy Efficiency',
    'Water Conservation',
    'Waste Management',
    'Transport'
  ];

  const handleParseCSV = () => {
    if (!csvText) {
      Alert.alert('Error', 'Please paste CSV data');
      return;
    }
    
    const readings = parseCSVtoReadings(csvText);
    if (readings.length === 0) {
      Alert.alert('Error', 'No valid readings found. Format: date,kWhUsed');
      return;
    }
    
    setCsvReadings(readings);
    setShowCsvModal(false);
    Alert.alert('Success', `${readings.length} readings loaded!`);
  };

  const handleReadingsLoaded = (readings: any[]) => {
    setCsvReadings(readings);
  };

  const handleSubmit = async () => {
    if (!name || !baselineKwh || !targetKwh) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    const project = {
      name,
      category,
      baselineKwh: parseFloat(baselineKwh),
      targetKwh: parseFloat(targetKwh),
      budget: budget ? parseFloat(budget) : 0,
      budgetUsed: 0,
      startDate: startDate || new Date().toISOString().split('T')[0],
      interventionType: category
    };

    setLoading(true);
    try {
      const newProject = await createProject(project);
      
      // Upload CSV readings if any
      if (csvReadings.length > 0) {
        await bulkUploadReadings(newProject.id, csvReadings);
      }
      
      // ✅ AUTO-REDIRECT WITHOUT ALERT - Go directly to project details
      router.replace({
        pathname: '/modal',
        params: { 
          projectId: newProject.id, 
          project: JSON.stringify(newProject) 
        }
      });
      
    } catch (error) {
      console.error('Error:', error);
      Alert.alert('Error', 'Failed to create project. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#3498db" />
        <Text style={styles.loadingText}>Creating project...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Back Button */}
      <View style={styles.backButtonContainer}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color="#2c3e50" />
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Project Name *</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="e.g., Solar Panel Installation"
          placeholderTextColor="#95a5a6"
        />

        <Text style={styles.label}>Category *</Text>
        <View style={styles.pickerContainer}>
          {categories.map(cat => (
            <TouchableOpacity
              key={cat}
              style={[styles.categoryOption, category === cat && styles.categorySelected]}
              onPress={() => setCategory(cat)}
            >
              <Text style={category === cat ? styles.categoryTextSelected : styles.categoryText}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Baseline kWh/month *</Text>
        <TextInput
          style={styles.input}
          value={baselineKwh}
          onChangeText={setBaselineKwh}
          keyboardType="numeric"
          placeholder="e.g., 192"
          placeholderTextColor="#95a5a6"
        />

        <Text style={styles.label}>Target kWh/month *</Text>
        <TextInput
          style={styles.input}
          value={targetKwh}
          onChangeText={setTargetKwh}
          keyboardType="numeric"
          placeholder="e.g., 75"
          placeholderTextColor="#95a5a6"
        />

        <Text style={styles.label}>Budget (optional)</Text>
        <TextInput
          style={styles.input}
          value={budget}
          onChangeText={setBudget}
          keyboardType="numeric"
          placeholder="e.g., 250000"
          placeholderTextColor="#95a5a6"
        />

        <Text style={styles.label}>Start Date (YYYY-MM-DD)</Text>
        <TextInput
          style={styles.input}
          value={startDate}
          onChangeText={setStartDate}
          placeholder="e.g., 2024-04-01 (when project started)"
          placeholderTextColor="#95a5a6"
        />

        {/* CSV File Uploader Component */}
        <CSVFileUploader 
          onReadingsLoaded={handleReadingsLoaded}
          onClear={() => setCsvReadings([])}
        />

        {/* CSV Preview */}
        {csvReadings.length > 0 && (
          <View style={styles.csvPreview}>
            <Ionicons name="checkmark-circle" size={20} color="#27ae60" />
            <Text style={styles.csvPreviewText}>
              ✅ {csvReadings.length} readings loaded from CSV
            </Text>
            <TouchableOpacity onPress={() => setCsvReadings([])}>
              <Text style={styles.csvClear}>Clear</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Manual CSV Entry Option */}
        <TouchableOpacity 
          style={styles.manualCsvButton} 
          onPress={() => setShowCsvModal(true)}
        >
          <Ionicons name="code-outline" size={20} color="#6c757d" />
          <Text style={styles.manualCsvButtonText}>Or Enter CSV Manually</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Create Project</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancelButton} onPress={() => router.back()}>
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
      </View>

      {/* Manual CSV Entry Modal */}
      <Modal visible={showCsvModal} animationType="slide" transparent>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Enter CSV Data</Text>
            <Text style={styles.modalSubtitle}>
              Format: date,kWhUsed,occupancy(optional)
            </Text>
            <TextInput
              style={styles.modalTextArea}
              value={csvText}
              onChangeText={setCsvText}
              multiline
              numberOfLines={10}
              placeholder="2024-01-01,192.4,180&#10;2024-02-01,188.7,165&#10;2024-03-01,197.3,210"
              placeholderTextColor="#95a5a6"
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.modalCancel} onPress={() => setShowCsvModal(false)}>
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalSubmit} onPress={handleParseCSV}>
                <Text style={styles.modalSubmitText}>Load Readings</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#7f8c8d',
  },
  backButtonContainer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: '#2c3e50',
  },
  form: {
    padding: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginTop: 12,
    marginBottom: 4,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 16,
    color: '#2c3e50',
  },
  pickerContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginVertical: 8,
  },
  categoryOption: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#ecf0f1',
    marginRight: 8,
    marginBottom: 8,
  },
  categorySelected: {
    backgroundColor: '#3498db',
  },
  categoryText: {
    color: '#2c3e50',
    fontSize: 14,
  },
  categoryTextSelected: {
    color: '#fff',
    fontSize: 14,
  },
  csvPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#d4edda',
    padding: 12,
    borderRadius: 8,
    marginVertical: 8,
    gap: 8,
  },
  csvPreviewText: {
    flex: 1,
    fontSize: 14,
    color: '#155724',
  },
  csvClear: {
    color: '#dc3545',
    fontSize: 12,
    fontWeight: '600',
  },
  manualCsvButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#dee2e6',
    gap: 8,
    marginVertical: 8,
  },
  manualCsvButtonText: {
    color: '#6c757d',
    fontSize: 14,
  },
  submitButton: {
    backgroundColor: '#27ae60',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cancelButton: {
    backgroundColor: '#ecf0f1',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  cancelButtonText: {
    color: '#7f8c8d',
    fontSize: 16,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    width: '90%',
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
  },
  modalSubtitle: {
    fontSize: 12,
    color: '#7f8c8d',
    marginBottom: 12,
  },
  modalTextArea: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 14,
    minHeight: 150,
    textAlignVertical: 'top',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    gap: 12,
  },
  modalCancel: {
    flex: 1,
    backgroundColor: '#ecf0f1',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  modalCancelText: {
    color: '#7f8c8d',
    fontSize: 16,
  },
  modalSubmit: {
    flex: 1,
    backgroundColor: '#27ae60',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  modalSubmitText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});