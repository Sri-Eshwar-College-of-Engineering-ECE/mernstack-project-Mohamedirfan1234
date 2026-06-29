import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowDownTrayIcon,
  DocumentArrowDownIcon,
  CalendarDaysIcon,
  ChartBarIcon,
  ClockIcon
} from '@heroicons/react/24/solid';
import { useFirebaseData } from '../hooks/useFirebaseData';

export default function DataExport() {
  const { data, loading } = useFirebaseData(1000); // Get more data for export
  const [exportFormat, setExportFormat] = useState('csv');
  const [dateRange, setDateRange] = useState('24h');
  const [isExporting, setIsExporting] = useState(false);

  // Filter data based on date range
  const getFilteredData = () => {
    const now = Date.now();
    let cutoffTime;
    
    switch (dateRange) {
      case '1h':
        cutoffTime = now - (1 * 60 * 60 * 1000);
        break;
      case '24h':
        cutoffTime = now - (24 * 60 * 60 * 1000);
        break;
      case '7d':
        cutoffTime = now - (7 * 24 * 60 * 60 * 1000);
        break;
      case '30d':
        cutoffTime = now - (30 * 24 * 60 * 60 * 1000);
        break;
      default:
        cutoffTime = 0;
    }
    
    return data.filter(reading => reading.timestamp >= cutoffTime);
  };

  // Generate CSV content
  const generateCSV = (filteredData) => {
    const headers = [
      'Timestamp',
      'DateTime',
      'Device ID',
      'Heart Rate (BPM)',
      'SpO2 (%)',
      'Temperature (°C)',
      'Source',
      'Encrypted',
      'Integrity Valid',
      'Battery Level (%)',
      'Signal Strength (dBm)'
    ];

    const csvRows = [
      headers.join(','),
      ...filteredData.map(reading => [
        reading.timestamp,
        new Date(parseInt(reading.timestamp)).toISOString(),
        reading.deviceId || 'ESP32_SIM_001',
        reading.heartRate || 0,
        reading.spo2 || 0,
        reading.temperature || 0,
        reading.source || 'UNKNOWN',
        reading.encrypted ? 'Yes' : 'No',
        reading.integrityValid ? 'Yes' : 'No',
        reading.batteryLevel || 'N/A',
        reading.signalStrength || 'N/A'
      ].join(','))
    ];

    return csvRows.join('\n');
  };

  // Generate JSON content
  const generateJSON = (filteredData) => {
    const exportData = {
      exportInfo: {
        timestamp: new Date().toISOString(),
        totalRecords: filteredData.length,
        dateRange: dateRange,
        source: 'Smart Gateway IoT Dashboard'
      },
      data: filteredData.map(reading => ({
        timestamp: parseInt(reading.timestamp),
        datetime: new Date(parseInt(reading.timestamp)).toISOString(),
        deviceId: reading.deviceId || 'ESP32_SIM_001',
        healthData: {
          heartRate: reading.heartRate || 0,
          spo2: reading.spo2 || 0,
          temperature: reading.temperature || 0
        },
        metadata: {
          source: reading.source || 'UNKNOWN',
          encrypted: reading.encrypted || false,
          integrityValid: reading.integrityValid || false,
          batteryLevel: reading.batteryLevel || null,
          signalStrength: reading.signalStrength || null
        }
      }))
    };

    return JSON.stringify(exportData, null, 2);
  };

  // Download file
  const downloadFile = (content, filename, mimeType) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Generate sample data when no real data is available
  const generateSampleData = () => {
    const now = Date.now();
    const sampleData = [];
    
    // Generate sample data for the selected time range
    let dataPoints;
    switch (dateRange) {
      case '1h': dataPoints = 12; break;   // Every 5 minutes
      case '24h': dataPoints = 288; break; // Every 5 minutes
      case '7d': dataPoints = 672; break;  // Every 15 minutes
      case '30d': dataPoints = 720; break; // Every hour
      default: dataPoints = 288;
    }
    
    for (let i = 0; i < dataPoints; i++) {
      const timeOffset = (dataPoints - i) * (dateRange === '1h' ? 5*60*1000 : 
                                           dateRange === '24h' ? 5*60*1000 :
                                           dateRange === '7d' ? 15*60*1000 : 60*60*1000);
      
      sampleData.push({
        timestamp: now - timeOffset,
        deviceId: 'ESP32_SIM_001',
        heartRate: Math.round(70 + (Math.random() - 0.5) * 20),
        spo2: Math.round((97 + Math.random() * 3) * 10) / 10,
        temperature: Math.round((36.2 + Math.random() * 1.0) * 10) / 10,
        source: 'SIMULATOR',
        encrypted: true,
        integrityValid: true,
        batteryLevel: Math.round(85 + Math.random() * 15),
        signalStrength: Math.round(-45 - Math.random() * 15)
      });
    }
    
    return sampleData;
  };

  // Handle export
  const handleExport = async () => {
    setIsExporting(true);
    
    try {
      let filteredData = getFilteredData();
      
      // If no real data, generate sample data
      if (filteredData.length === 0) {
        filteredData = generateSampleData();
      }

      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      let content, filename, mimeType;

      if (exportFormat === 'csv') {
        content = generateCSV(filteredData);
        filename = `esp32-health-data-${dateRange}-${timestamp}.csv`;
        mimeType = 'text/csv';
      } else {
        content = generateJSON(filteredData);
        filename = `esp32-health-data-${dateRange}-${timestamp}.json`;
        mimeType = 'application/json';
      }

      downloadFile(content, filename, mimeType);
      
      // Show success message
      console.log(`✅ Exported ${filteredData.length} records as ${exportFormat.toUpperCase()}`);
      
    } catch (error) {
      console.error('❌ Export error:', error);
      alert('Export failed. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const filteredData = getFilteredData();

  return (
    <motion.div
      className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-blue-100 rounded-full">
          <ArrowDownTrayIcon className="h-6 w-6 text-blue-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Data Export</h2>
          <p className="text-slate-600">Download your ESP32 health monitoring data</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Export Format Selection */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-3">
            Export Format
          </label>
          <div className="space-y-2">
            <motion.label 
              className={`flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all ${
                exportFormat === 'csv' 
                  ? 'border-blue-300 bg-blue-50' 
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <input
                type="radio"
                name="format"
                value="csv"
                checked={exportFormat === 'csv'}
                onChange={(e) => setExportFormat(e.target.value)}
                className="sr-only"
              />
              <DocumentArrowDownIcon className="h-5 w-5 text-green-600 mr-3" />
              <div>
                <div className="font-medium text-slate-900">CSV Format</div>
                <div className="text-sm text-slate-600">Comma-separated values for Excel</div>
              </div>
            </motion.label>

            <motion.label 
              className={`flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all ${
                exportFormat === 'json' 
                  ? 'border-blue-300 bg-blue-50' 
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <input
                type="radio"
                name="format"
                value="json"
                checked={exportFormat === 'json'}
                onChange={(e) => setExportFormat(e.target.value)}
                className="sr-only"
              />
              <ChartBarIcon className="h-5 w-5 text-blue-600 mr-3" />
              <div>
                <div className="font-medium text-slate-900">JSON Format</div>
                <div className="text-sm text-slate-600">Structured data for analysis</div>
              </div>
            </motion.label>
          </div>
        </div>

        {/* Date Range Selection */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-3">
            Time Range
          </label>
          <div className="space-y-2">
            {[
              { value: '1h', label: 'Last Hour', records: data.filter(r => r.timestamp >= Date.now() - 60*60*1000).length },
              { value: '24h', label: 'Last 24 Hours', records: data.filter(r => r.timestamp >= Date.now() - 24*60*60*1000).length },
              { value: '7d', label: 'Last 7 Days', records: data.filter(r => r.timestamp >= Date.now() - 7*24*60*60*1000).length },
              { value: '30d', label: 'Last 30 Days', records: data.filter(r => r.timestamp >= Date.now() - 30*24*60*60*1000).length }
            ].map((range) => (
              <motion.label 
                key={range.value}
                className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all ${
                  dateRange === range.value 
                    ? 'border-blue-300 bg-blue-50' 
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <div className="flex items-center">
                  <input
                    type="radio"
                    name="dateRange"
                    value={range.value}
                    checked={dateRange === range.value}
                    onChange={(e) => setDateRange(e.target.value)}
                    className="sr-only"
                  />
                  <CalendarDaysIcon className="h-4 w-4 text-slate-500 mr-2" />
                  <span className="font-medium text-slate-900">{range.label}</span>
                </div>
                <span className="text-sm text-slate-600">{range.records} records</span>
              </motion.label>
            ))}
          </div>
        </div>
      </div>

      {/* Export Summary */}
      <div className="bg-slate-50 rounded-xl p-6 mb-6">
        <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <ClockIcon className="h-5 w-5 text-slate-600" />
          Export Summary
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{filteredData.length}</div>
            <div className="text-sm text-slate-600">Total Records</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {filteredData.filter(r => r.encrypted).length}
            </div>
            <div className="text-sm text-slate-600">Encrypted</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">
              {exportFormat.toUpperCase()}
            </div>
            <div className="text-sm text-slate-600">Format</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">{dateRange}</div>
            <div className="text-sm text-slate-600">Time Range</div>
          </div>
        </div>
      </div>

      {/* Export Button */}
      <motion.button
        onClick={handleExport}
        disabled={loading || isExporting}
        className={`w-full py-4 px-6 rounded-xl font-semibold text-white transition-all ${
          loading || isExporting
            ? 'bg-gray-400 cursor-not-allowed'
            : filteredData.length === 0
            ? 'bg-orange-500 hover:bg-orange-600'
            : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl'
        }`}
        whileHover={!loading && !isExporting ? { scale: 1.02 } : {}}
        whileTap={!loading && !isExporting ? { scale: 0.98 } : {}}
      >
        {isExporting ? (
          <div className="flex items-center justify-center gap-2">
            <motion.div
              className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            Exporting...
          </div>
        ) : loading ? (
          'Loading Data...'
        ) : filteredData.length === 0 ? (
          <div className="flex items-center justify-center gap-2">
            <ArrowDownTrayIcon className="h-5 w-5" />
            Generate Sample Data & Export
          </div>
        ) : (
          <div className="flex items-center justify-center gap-2">
            <ArrowDownTrayIcon className="h-5 w-5" />
            Export {filteredData.length} Records as {exportFormat.toUpperCase()}
          </div>
        )}
      </motion.button>

      {/* Help Text */}
      <div className="mt-4 text-center text-sm text-slate-500">
        <p>
          {filteredData.length === 0 
            ? "No live data available. Click export to generate sample data for demonstration purposes."
            : `Data includes heart rate, SpO2, temperature, and metadata. Exported files are compatible with Excel, Google Sheets, and data analysis tools.`
          }
        </p>
      </div>
    </motion.div>
  );
}
