import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Thermometer, Cloud, Wind, Droplets } from 'lucide-react';

interface WeatherConditions {
  temperature: number;
  weatherCode: number;
  precipitation: number;
  cloudCover: number;
  windSpeed: number;
  description: string;
}

interface WeatherDetailsProps {
  weather: WeatherConditions;
}

export function WeatherDetails({ weather }: WeatherDetailsProps) {
  return (
    <Card className="card-graffiti">
      <CardHeader>
        <CardTitle className="text-xl font-black uppercase tracking-wide text-stencil text-accent">
          Current Conditions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-3 p-3 border-2 border-foreground/20 bg-muted/50 shadow-graffiti-sm">
            <div className="w-10 h-10 border-2 border-foreground/30 bg-primary/20 flex items-center justify-center">
              <Thermometer className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-bold uppercase">Temperature</p>
              <p className="text-lg font-black">{weather.temperature.toFixed(1)}°C</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 border-2 border-foreground/20 bg-muted/50 shadow-graffiti-sm">
            <div className="w-10 h-10 border-2 border-foreground/30 bg-primary/20 flex items-center justify-center">
              <Droplets className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-bold uppercase">Precipitation</p>
              <p className="text-lg font-black">{weather.precipitation.toFixed(1)} mm</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 border-2 border-foreground/20 bg-muted/50 shadow-graffiti-sm">
            <div className="w-10 h-10 border-2 border-foreground/30 bg-primary/20 flex items-center justify-center">
              <Cloud className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-bold uppercase">Cloud Cover</p>
              <p className="text-lg font-black">{weather.cloudCover}%</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 border-2 border-foreground/20 bg-muted/50 shadow-graffiti-sm">
            <div className="w-10 h-10 border-2 border-foreground/30 bg-primary/20 flex items-center justify-center">
              <Wind className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-bold uppercase">Wind Speed</p>
              <p className="text-lg font-black">{weather.windSpeed.toFixed(1)} km/h</p>
            </div>
          </div>
        </div>

        <div className="mt-4 p-3 border-4 border-accent bg-accent/30 shadow-graffiti-sm">
          <p className="text-sm font-black text-center uppercase tracking-wide">{weather.description}</p>
        </div>
      </CardContent>
    </Card>
  );
}
