import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Thermometer } from 'lucide-react';

interface TemperatureConversionCardProps {
  fahrenheit: number;
  celsius: number;
}

export function TemperatureConversionCard({ fahrenheit, celsius }: TemperatureConversionCardProps) {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Temperature Conversion</CardTitle>
        <Thermometer className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{fahrenheit}°F = {celsius}°C</div>
        <p className="text-xs text-muted-foreground">
          Fahrenheit to Celsius conversion
        </p>
      </CardContent>
    </Card>
  );
}