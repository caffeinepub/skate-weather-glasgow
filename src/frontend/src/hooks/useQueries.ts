import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';

interface WeatherConditions {
  temperature: number;
  weatherCode: number;
  precipitation: number;
  cloudCover: number;
  windSpeed: number;
  description: string;
}

interface WeatherCheckResult {
  isGoodForSkating: boolean;
  reason: string;
  weather: WeatherConditions;
}

// WMO Weather interpretation codes
const getWeatherDescription = (code: number): string => {
  const weatherCodes: Record<number, string> = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Fog',
    48: 'Depositing rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    56: 'Light freezing drizzle',
    57: 'Dense freezing drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    66: 'Light freezing rain',
    67: 'Heavy freezing rain',
    71: 'Slight snow fall',
    73: 'Moderate snow fall',
    75: 'Heavy snow fall',
    77: 'Snow grains',
    80: 'Slight rain showers',
    81: 'Moderate rain showers',
    82: 'Violent rain showers',
    85: 'Slight snow showers',
    86: 'Heavy snow showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with slight hail',
    99: 'Thunderstorm with heavy hail',
  };
  return weatherCodes[code] || 'Unknown';
};

const isWeatherGoodForSkating = (
  weatherCode: number,
  precipitation: number
): { isGood: boolean; reason: string } => {
  // Freezing conditions (icy): codes 48, 56, 57, 66, 67
  const freezingCodes = [48, 56, 57, 66, 67];
  if (freezingCodes.includes(weatherCode)) {
    return { isGood: false, reason: 'Icy conditions detected - not safe for skating' };
  }

  // Rain conditions (wet): codes 51-67, 80-82
  const rainCodes = [51, 53, 55, 61, 63, 65, 80, 81, 82];
  if (rainCodes.includes(weatherCode)) {
    return { isGood: false, reason: 'Rainy conditions - surfaces will be wet' };
  }

  // Snow conditions (wet/icy): codes 71-77, 85-86
  const snowCodes = [71, 73, 75, 77, 85, 86];
  if (snowCodes.includes(weatherCode)) {
    return { isGood: false, reason: 'Snow conditions - not ideal for skating' };
  }

  // Thunderstorm/hail: codes 95-99
  const stormCodes = [95, 96, 99];
  if (stormCodes.includes(weatherCode)) {
    return { isGood: false, reason: 'Severe weather - stay safe indoors' };
  }

  // Check for active precipitation
  if (precipitation > 0) {
    return { isGood: false, reason: 'Active precipitation detected' };
  }

  return { isGood: true, reason: 'Perfect conditions for skating!' };
};

export function useWeatherCheck() {
  const { actor, isFetching: isActorFetching } = useActor();

  return useQuery<WeatherCheckResult>({
    queryKey: ['weather-check'],
    queryFn: async () => {
      if (!actor) {
        console.error('Weather check failed: Actor not initialized');
        throw new Error('Actor not initialized');
      }

      try {
        console.log('Fetching weather data from backend...');
        const response = await actor.shouldYouGoSkatingToday();
        console.log('Backend response received:', response);

        if (!response) {
          console.error('Weather check failed: Empty response from backend');
          throw new Error('Empty response from backend');
        }

        let data;
        try {
          data = JSON.parse(response);
          console.log('Parsed weather data:', data);
        } catch (parseError) {
          console.error('Weather check failed: JSON parse error', parseError);
          console.error('Raw response:', response);
          throw new Error('Failed to parse weather data');
        }

        if (!data.current) {
          console.error('Weather check failed: Missing current weather data', data);
          throw new Error('Invalid weather data structure');
        }

        const current = data.current;
        const weatherCode = current.weathercode ?? current.weather_code ?? 0;
        const temperature = current.temperature_2m ?? 0;
        const precipitation = current.precipitation ?? 0;
        const cloudCover = current.cloudcover ?? current.cloud_cover ?? 0;
        const windSpeed = current.wind_speed_10m ?? 0;

        console.log('Extracted weather values:', {
          weatherCode,
          temperature,
          precipitation,
          cloudCover,
          windSpeed,
        });

        const weather: WeatherConditions = {
          temperature,
          weatherCode,
          precipitation,
          cloudCover,
          windSpeed,
          description: getWeatherDescription(weatherCode),
        };

        const { isGood, reason } = isWeatherGoodForSkating(weatherCode, precipitation);

        const result = {
          isGoodForSkating: isGood,
          reason,
          weather,
        };

        console.log('Weather check result:', result);
        return result;
      } catch (error) {
        console.error('Weather check error:', error);
        throw error;
      }
    },
    enabled: false, // Only run when manually triggered
    staleTime: 5 * 60 * 1000, // Consider data fresh for 5 minutes
    retry: 1, // Retry once on failure
  });
}
