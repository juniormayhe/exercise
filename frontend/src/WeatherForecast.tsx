import { useEffect } from "react";

const WeatherForecast: React.FC = () => {
  // chamar a API GET https://localhost:7166/weatherforecast

  const fetchWeather = async () => {
    try {
      const response = await fetch("https://localhost:7166/weatherforecast");

      if (!response.ok) {
        throw new Error("Web API is down!");
      }

      console.log(response);
    } catch (error) {
      console.error("Error fetching weather data:", error);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  return <div>Weather Forecast Component</div>;
};

export default WeatherForecast;
