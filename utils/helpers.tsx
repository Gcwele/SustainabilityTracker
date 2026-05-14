import { format, parseISO } from 'date-fns';

export const formatDate = (dateString: string) => {
  if (!dateString) return 'N/A';
  return format(parseISO(dateString), 'MMM yyyy');
};

export const formatCurrency = (amount: number) => {
  if (!amount && amount !== 0) return 'N/A';
  return new Intl.NumberFormat('en-ZA', {
    style: 'currency',
    currency: 'ZAR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatNumber = (num: number, decimals: number = 1) => {
  if (!num && num !== 0) return 'N/A';
  return num.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

export const getProgressColor = (percentage: number) => {
  if (percentage >= 80) return '#27ae60';
  if (percentage >= 50) return '#f39c12';
  return '#e74c3c';
};

export const calculateProgress = (current: number, target: number) => {
  if (!current || !target || target === 0) return 0;
  const progress = (current / target) * 100;
  return Math.min(100, Math.max(0, progress));
};

export const getConfidenceLabel = (score: number) => {
  if (score >= 0.8) return 'High Confidence';
  if (score >= 0.6) return 'Medium Confidence';
  return 'Low Confidence';
};

export const getConfidenceColor = (score: number) => {
  if (score >= 0.8) return '#27ae60';
  if (score >= 0.6) return '#f39c12';
  return '#e74c3c';
};

export const getCategoryColor = (category: string) => {
  const colors: Record<string, string> = {
    'Energy Efficiency': '#3498db',
    'Water Conservation': '#2ecc71',
    'Waste Management': '#e67e22',
    'Transport': '#9b59b6',
  };
  return colors[category] || '#95a5a6';
};


export const parseCSVtoReadings = (csvText: string) => {
  const lines = csvText.trim().split('\n');
  const readings = [];
  
  for (let i = 1; i < lines.length; i++) { 
    const values = lines[i].split(',');
    if (values.length >= 2 && values[0] && values[1]) {
      readings.push({
        date: values[0].trim(),
        kwhUsed: parseFloat(values[1].trim()),
        occupancy: values[2] ? parseInt(values[2].trim()) : null
      });
    }
  }
  return readings;
};