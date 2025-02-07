import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CloudSun } from 'lucide-react';

interface WeatherCardProps {
  location: string;
  temperature: number;
}

export function WeatherCard({ location, temperature }: WeatherCardProps) {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Weather</CardTitle>
        <CloudSun className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{location}</div>
        <p className="text-xs text-muted-foreground">
          Current temperature: {temperature}°F
        </p>
      </CardContent>
    </Card>
  );
}