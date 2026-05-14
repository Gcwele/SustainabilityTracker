import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { parseCSVtoReadings } from '../../utils/helpers';

interface CSVFileUploaderProps {
  onReadingsLoaded: (readings: any[]) => void;
  onClear?: () => void;
}

export const CSVFileUploader: React.FC<CSVFileUploaderProps> = ({ 
  onReadingsLoaded, 
  onClear 
}) => {
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [readingsCount, setReadingsCount] = useState(0);

  // Handle file input change for web
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setLoading(true);

    const reader = new FileReader();
    reader.onload = async (e) => {
      const text = e.target?.result as string;
      const readings = parseCSVtoReadings(text);
      
      if (readings.length === 0) {
        Alert.alert('Error', 'No valid readings found in CSV file. Please check the format.');
        setLoading(false);
        return;
      }
      
      setReadingsCount(readings.length);
      onReadingsLoaded(readings);
      setLoading(false);
    };
    
    reader.onerror = () => {
      Alert.alert('Error', 'Failed to read file');
      setLoading(false);
    };
    
    reader.readAsText(file);
  };

  const handleClear = () => {
    setFileName(null);
    setReadingsCount(0);
    if (onClear) onClear();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📁 Upload CSV File</Text>
      <Text style={styles.subtitle}>
        Upload your meter readings from a CSV file
      </Text>

      {!fileName ? (
        <label htmlFor="csv-file-input" style={styles.uploadButton}>
          <Ionicons name="cloud-upload-outline" size={24} color="#3498db" />
          <Text style={styles.uploadButtonText}>Choose CSV File</Text>
          <input
            id="csv-file-input"
            type="file"
            accept=".csv"
            onChange={handleFileUpload}
            style={{ display: 'none' }}
          />
        </label>
      ) : (
        <View style={styles.fileInfo}>
          {loading ? (
            <ActivityIndicator size="small" color="#3498db" />
          ) : (
            <>
              <Ionicons name="document-text-outline" size={24} color="#27ae60" />
              <View style={styles.fileDetails}>
                <Text style={styles.fileName} numberOfLines={1}>
                  {fileName}
                </Text>
                <Text style={styles.readingsCount}>
                  {readingsCount} readings loaded
                </Text>
              </View>
              <TouchableOpacity onPress={handleClear} style={styles.clearButton}>
                <Ionicons name="close-circle" size={24} color="#e74c3c" />
              </TouchableOpacity>
            </>
          )}
        </View>
      )}

      <View style={styles.formatExample}>
        <Text style={styles.formatTitle}>Expected CSV Format:</Text>
        <Text style={styles.formatText}>
          date,kWhUsed,occupancy(optional)
          {"\n"}2024-01-01,118.5,180
          {"\n"}2024-02-01,122.3,185
          {"\n"}2024-03-01,119.8,178
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e9ecef',
    marginVertical: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12,
    color: '#6c757d',
    marginBottom: 16,
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e7f1ff',
    padding: 16,
    borderRadius: 8,
    gap: 8,
    borderWidth: 2,
    borderColor: '#b8daff',
    borderStyle: 'dashed',
    cursor: 'pointer',
  },
  uploadButtonText: {
    color: '#004085',
    fontSize: 14,
    fontWeight: '600',
  },
  fileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#d4edda',
    padding: 12,
    borderRadius: 8,
    gap: 12,
  },
  fileDetails: {
    flex: 1,
  },
  fileName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#155724',
  },
  readingsCount: {
    fontSize: 12,
    color: '#155724',
    opacity: 0.8,
  },
  clearButton: {
    padding: 4,
  },
  formatExample: {
    marginTop: 12,
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  formatTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#495057',
    marginBottom: 8,
  },
  formatText: {
    fontSize: 11,
    color: '#6c757d',
    fontFamily: 'monospace',
  },
});