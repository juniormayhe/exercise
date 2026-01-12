import React, { useState, useEffect } from 'react';

interface WeatherData {
  date: string;
  temperatureC: number;
  temperatureF: number;
  summary: string;
}

const WeatherForecast: React.FC = () => {
  const [weatherData, setWeatherData] = useState<WeatherData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  const fetchWeatherData = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('https://localhost:7166/WeatherForecast');

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: WeatherData[] = await response.json();
      setWeatherData(data);
    } catch (err) {
      setError('Backend is offline or unreachable. Please make sure the API is running on https://localhost:7166');
      console.error('Error fetching weather data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeatherData();
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Weather Forecast</h1>

      <button onClick={fetchWeatherData} style={styles.button}>
        Refresh
      </button>

      {loading && <p style={styles.loading}>Loading weather data...</p>}

      {error && (
        <div style={styles.error}>
          <p><strong>Error:</strong></p>
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && weatherData.length > 0 && (
        <div style={styles.dataContainer}>
          {weatherData.map((item, index) => (
            <div key={index} style={styles.card}>
              <h3 style={styles.date}>{item.date}</h3>
              <div style={styles.temperature}>
                <span style={styles.tempValue}>{item.temperatureC}°C</span>
                <span style={styles.tempValueSecondary}>({item.temperatureF}°F)</span>
              </div>
              <p style={styles.summary}>{item.summary}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
  },
  title: {
    textAlign: 'center' as const,
    color: '#333',
    marginBottom: '20px',
  },
  button: {
    display: 'block',
    margin: '0 auto 20px',
    padding: '10px 20px',
    fontSize: '16px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },
  loading: {
    textAlign: 'center' as const,
    fontSize: '18px',
    color: '#666',
  },
  error: {
    backgroundColor: '#f8d7da',
    border: '1px solid #f5c6cb',
    color: '#721c24',
    padding: '15px',
    borderRadius: '5px',
    marginTop: '20px',
  },
  dataContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginTop: '20px',
  },
  card: {
    backgroundColor: '#f8f9fa',
    border: '1px solid #dee2e6',
    borderRadius: '8px',
    padding: '20px',
    textAlign: 'center' as const,
    transition: 'transform 0.2s',
  },
  date: {
    color: '#495057',
    marginBottom: '10px',
  },
  temperature: {
    fontSize: '24px',
    fontWeight: 'bold' as const,
    color: '#007bff',
    marginBottom: '10px',
  },
  tempValue: {
    marginRight: '10px',
  },
  tempValueSecondary: {
    fontSize: '16px',
    color: '#6c757d',
  },
  summary: {
    color: '#6c757d',
    fontSize: '14px',
    fontStyle: 'italic' as const,
  },
};

export default WeatherForecast;
