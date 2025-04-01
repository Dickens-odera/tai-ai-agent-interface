"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ApiRequestData, DeveloperApiKeyChartProps, ScalingConfig } from "@/lib/shared/interfaces"
import { format, subDays, subHours, subMinutes } from "date-fns";
import { formatNumber } from "@/lib/utils"
import { getApiKeyChartData } from "@/actions/apiKeys"

const chartConfig = {
  apiRequests: { label: "API Requests" },
  successful: { label: "Successful ", color: "#43A047" }, // Green
  redirected: { label: "Redirected ", color: "#FFA500" }, // Orange
  clientErrors: { label: "Client Errors ", color: "#E53935" }, // Red
  serverErrors: { label: "Server Errors ", color: "#8B0000" }, // Dark Red
} satisfies ChartConfig;

export function ChartCardShimmer() {
  return (
    <Card className="overflow-hidden shadow-lg rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-black">
      <CardHeader className="flex items-center gap-2 space-y-0 border-b border-gray-200 dark:border-gray-800 py-5 sm:flex-row">
        <div className="grid flex-1 gap-1 text-center sm:text-left">
          <div className="h-6 w-1/2 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-md animate-shimmer" />
          <div className="h-4 w-3/4 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-md animate-shimmer mt-2" />
        </div>
        <div className="h-10 w-[160px] bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-lg animate-shimmer sm:ml-auto" />
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <div className="aspect-auto h-[250px] w-full bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-md animate-shimmer" />
      </CardContent>
    </Card>
  );
}

export function DeveloperKeyChart({ initialData }: DeveloperApiKeyChartProps) {
  const [timeRange, setTimeRange] = React.useState<"5min" | "15min" | "1h" | "24h" | "7d" | "30d" | "90d" | "180d" | "365d" | "all">("7d");
  const [data, setData] = React.useState<ApiRequestData[]>([]);
  const [scalingConfig, setScalingConfig] = React.useState<ScalingConfig>({
    yAxis: {
      scale: 'linear',
      label: 'Requests'
    }
  });

  const filteredData = React.useMemo(() => {
    const now = new Date();
    let startDate: Date;

    //24hrs, 7days, 30Days, 3Months, 6Months, 12 Months

    switch (timeRange) {
      case "5min":
        startDate = subMinutes(now, 5)
        break;
      case "15min":
        startDate = subMinutes(now, 15)
        break;
      case "1h":
        startDate = subHours(now, 1);
        break;
      case "24h":
        startDate = subHours(now, 24);
        break;
      case "7d":
        startDate = subDays(now, 7);
        break;
      case "30d":
        startDate = subDays(now, 30);
        break;
      case "90d":
        startDate = subDays(now, 90); //3 Months
        break;
      case "180d":
        startDate = subDays(now, 180); // 6 Months
        break;
      case "365d":
        startDate = subDays(now, 365); //12 Months
        break;
      case "all":
        return initialData; // No filtering for "All Time"
      default:
        startDate = subHours(now, 24);
    }

    return initialData.filter((item) => {
      const itemDate = new Date(item.date);
      return itemDate >= startDate;
    });
  }, [timeRange, initialData]);

  const aggregateHighVolumeData = (
    rawData: ApiRequestData[], 
    maxDataPoints: number = 500
  ): ApiRequestData[] => {
    if (rawData.length <= maxDataPoints) return rawData;
  
    const aggregatedData: ApiRequestData[] = [];
    const intervalSize = Math.ceil(rawData.length / maxDataPoints);
  
    for (let i = 0; i < rawData.length; i += intervalSize) {
      const chunk = rawData.slice(i, i + intervalSize);
      
      const aggregatedPoint: ApiRequestData = {
        date: chunk[Math.floor(chunk.length / 2)].date, // Middle timestamp
        successful: chunk.reduce((sum, item) => sum + item.successful, 0),
        redirected: chunk.reduce((sum, item) => sum + item.redirected, 0),
        clientErrors: chunk.reduce((sum, item) => sum + item.clientErrors, 0),
        serverErrors: chunk.reduce((sum, item) => sum + item.serverErrors, 0),
      };
  
      aggregatedData.push(aggregatedPoint);
    }
  
    return aggregatedData;
  };

  const useLogarithmicScaling = (data: ApiRequestData[]): ScalingConfig => {
    const maxValue = Math.max(
      Math.max(...data.map(d => d.successful)),
      Math.max(...data.map(d => d.redirected)),
      Math.max(...data.map(d => d.clientErrors)),
      Math.max(...data.map(d => d.serverErrors))
    );
  
    // If daily requests exceed 100,000, log scale
    if (maxValue > 100000) {
      return {
        yAxis: {
          scale: 'log',
          label: 'Requests (Log Scale)'
        }
      };
    }
  
    return {
      yAxis: {
        scale: 'linear',
        label: 'Requests'
      }
    };
  };
  
  const hasSuccessful = filteredData.some((item) => item.successful > 0);
  const hasRedirected = filteredData.some((item) => item.redirected > 0);
  const hasClientErrors = filteredData.some((item) => item.clientErrors > 0);
  const hasServerErrors = filteredData.some((item) => item.serverErrors > 0);

  // Determine if data spans multiple days or years for dynamic formatting
  const dates = filteredData.map((item) => new Date(item.date));
  const minDate = dates.length > 0 ? new Date(Math.min(...dates.map((d) => d.getTime()))) : new Date();
  const maxDate = dates.length > 0 ? new Date(Math.max(...dates.map((d) => d.getTime()))) : new Date();
  const spansMultipleDays = minDate.toDateString() !== maxDate.toDateString();
  const spansMultipleYears = minDate.getFullYear() !== maxDate.getFullYear();

  const maxStackedValue = filteredData.reduce((max, item) => {
    const total = (item.successful || 0) + (item.redirected || 0) + (item.clientErrors || 0) + (item.serverErrors || 0);
    return Math.max(max, total);
  }, 0);

  const formatPeriod = (filteredPeriod: string) =>{
    let _period: string;
    switch (filteredPeriod) {
      case "5min":
        _period = "last 5 Minutes"
        break;
      case "15min":
        _period = "last 15 Minutes"
        break;
      case "1h":
        _period = "last 1 Hour"
        break;
      case "24h":
        _period = "last 24 Hours"
        break;
      case "7d":
        _period = "last 7 Days"
        break;
      case "30d":
        _period = "last 30 Days"
        break;
      case "90d":
        _period = "last 3 Months"
        break;
      case "180d":
        _period = "last 6 Months";
        break;
      case "365d":
        _period = "last 12 Months";
        break;
      case "all":
        return "selected period";
      default:
        _period = "last 24 Hours"
    }

    return _period;
  }

  React.useEffect(() => {
    const fetchData = async () => {
      const chartData = await getApiKeyChartData({
        page: 1,
        pageSize: 1000,
        startDate: subDays(new Date(), 30),
        endDate: new Date()
      });

      if (chartData) {
        const processedData = aggregateHighVolumeData(chartData);
        setData(processedData);
        setScalingConfig(useLogarithmicScaling(processedData));
      }
    };

    //fetchData();
  }, []);

  return (
    <Card>
      <CardHeader className="flex items-center gap-2 space-y-0 border-b py-5 sm:flex-row">
        <div className="grid flex-1 gap-1 text-center sm:text-left">
          <CardTitle>Api Requests - Interactive</CardTitle>
          <CardDescription>
            {`Showing total Api Requests for the ${formatPeriod(timeRange)}.`}
          </CardDescription>
        </div>
        <Select 
            value={timeRange} 
            onValueChange={
                (value: string) => setTimeRange(value as "5min" | "15min" | "1h" | "24h" | "7d" | "30d" | "90d" | "180d" | "365d" | "all")
            }>
          <SelectTrigger className="w-[160px] rounded-lg sm:ml-auto" aria-label="Select a value">
            <SelectValue placeholder="Last 24 Hours" />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            {/* <SelectItem value="5min" className="rounded-lg">Last 5 Minutes</SelectItem>
            <SelectItem value="15min" className="rounded-lg">Last 15 Minutes</SelectItem>
            <SelectItem value="1h" className="rounded-lg">Last 1 Hour</SelectItem> */}
            <SelectItem value="24h" className="rounded-lg">Last 24 Hours</SelectItem>
            <SelectItem value="7d" className="rounded-lg">Last 7 Days</SelectItem>
            <SelectItem value="30d" className="rounded-lg">Last 30 Days</SelectItem>
            <SelectItem value="90d" className="rounded-lg">Last 3 Months</SelectItem>
            <SelectItem value="180d" className="rounded-lg">Last 6 Months</SelectItem>
            <SelectItem value="365d" className="rounded-lg">Last 12 Months</SelectItem>
            <SelectItem value="all" className="rounded-lg">All Time</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <AreaChart 
              data={filteredData}
              >
            <defs>
              <linearGradient id="fillSuccessful" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#9333ea" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#9333ea" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="fillRedirected" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FFA500" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#FFA500" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="fillClientErrors" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#E53935" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#E53935" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="fillServerErrors" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8B0000" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#8B0000" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
             <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value);
                if (timeRange === "5min" || timeRange === "15min" || timeRange === "1h") {
                  return spansMultipleDays ? format(date, "MMM d HH:mm") : format(date, "HH:mm");
                } else if (timeRange === "24h" || timeRange === "7d") {
                  return format(date, "MMM d HH:mm");
                } else if (timeRange === "30d" || timeRange === "90d") {
                  return spansMultipleYears ? format(date, "MMM d, yyyy") : format(date, "MMM d");
                }
                return spansMultipleYears ? format(date, "MMM d, yyyy") : format(date, "MMM d");
              }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              allowDecimals={false}
              tickMargin={8}
              domain={[0, Math.ceil(maxStackedValue * 1.1)]}
              tickFormatter={(value) => formatNumber(value)}
              label={{
                value: "API Requests", 
                angle: -90, 
                position: 'insideLeft', 
                style: { 
                  textAnchor: 'middle',
                  //fontWeight: 'bold',
                  color: "black" 
                }
              }}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(value) => {
                    const date = new Date(value);
                    if (timeRange === "5min" || timeRange === "15min" || timeRange === "1h") {
                      return format(date, "MMM d, HH:mm");
                    } else if (timeRange === "24h" || timeRange === "7d") {
                      return format(date, "MMM d, HH:mm");
                    } else if (timeRange === "30d" || timeRange === "90d") {
                      return format(date, "MMM d, HH:mm");
                    }
                    return spansMultipleYears ? format(date, "MMM d, yyyy") : format(date, "MMM d");
                  }}
                  indicator="dot"
                  valueFormatter={(value) => formatNumber(value as number)}
                />
              }
            />
            {hasSuccessful && (
              <Area
                dataKey="successful"
                type="natural"
                fill="url(#fillSuccessful)"
                //stroke="#43A047"
                stroke="#9333ea"
                stackId="a"
              />
            )}
            {hasRedirected && (
              <Area
                dataKey="redirected"
                type="natural"
                fill="url(#fillRedirected)"
                stroke="#FFA500"
                stackId="a"
              />
            )}
            {hasClientErrors && (
              <Area
                dataKey="clientErrors"
                type="natural"
                fill="url(#fillClientErrors)"
                stroke="#E53935"
                stackId="a"
              />
            )}
            {hasServerErrors && (
              <Area
                dataKey="serverErrors"
                type="natural"
                fill="url(#fillServerErrors)"
                stroke="#8B0000"
                stackId="a"
              />
            )}
            <ChartLegend content={<ChartLegendContent />} />
          </AreaChart>
        </ChartContainer>
        {filteredData.length === 0 && (
          <div className="text-center text-muted-foreground mt-4">
            No data available for the selected period.
          </div>
        )}
      </CardContent>
    </Card>
  )
}
