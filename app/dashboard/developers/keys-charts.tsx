"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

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
import { DeveloperApiKeyChartProps } from "@/lib/shared/interfaces"
import { format, subDays, subHours, subMinutes } from "date-fns";

const chartData = [
  { date: "2024-04-01", successful: 222, failed: 150 },
  { date: "2024-04-02", successful: 97,  failed: 180 },
  { date: "2024-04-03", successful: 167, failed: 120 },
  { date: "2024-04-04", successful: 242, failed: 260 },
  { date: "2024-04-05", successful: 373, failed: 290 },
  { date: "2024-04-06", successful: 301, failed: 340 },
  { date: "2024-04-07", successful: 245, failed: 180 },
  { date: "2024-04-08", successful: 409, failed: 320 },
  { date: "2024-04-09", successful: 59, failed: 110 },
  { date: "2024-04-10", successful: 261, failed: 190 },
  { date: "2024-04-11", successful: 327, failed: 350 },
  { date: "2024-04-12", successful: 292, failed: 210 },
  { date: "2024-04-13", successful: 342, failed: 380 },
  { date: "2024-04-14", successful: 137, failed: 220 },
  { date: "2024-04-15", successful: 120, failed: 170 },
  { date: "2024-04-16", successful: 138, failed: 190 },
  { date: "2024-04-17", successful: 446, failed: 360 },
  { date: "2024-04-18", successful: 364, failed: 410 },
  { date: "2024-04-19", successful: 243, failed: 180 },
  { date: "2024-04-20", successful: 89, failed: 150 },
  { date: "2024-04-21", successful: 137, failed: 200 },
  { date: "2024-04-22", successful: 224, failed: 170 },
  { date: "2024-04-23", successful: 138, failed: 230 },
  { date: "2024-04-24", successful: 387, failed: 290 },
  { date: "2024-04-25", successful: 215, failed: 250 },
  { date: "2024-04-26", successful: 75, failed: 130 },
  { date: "2024-04-27", successful: 383, failed: 420 },
  { date: "2024-04-28", successful: 122, failed: 180 },
  { date: "2024-04-29", successful: 315, failed: 240 },
  { date: "2024-04-30", successful: 454, failed: 380 },
  { date: "2024-05-01", successful: 165, failed: 220 },
  { date: "2024-05-02", successful: 293, failed: 310 },
  { date: "2024-05-03", successful: 247, failed: 190 },
  { date: "2024-05-04", successful: 385, failed: 420 },
  { date: "2024-05-05", successful: 481, failed: 390 },
  { date: "2024-05-06", successful: 498, failed: 520 },
  { date: "2024-05-07", successful: 388, failed: 300 },
  { date: "2024-05-08", successful: 149, failed: 210 },
  { date: "2024-05-09", successful: 227, failed: 180 },
  { date: "2024-05-10", successful: 293, failed: 330 },
  { date: "2024-05-11", successful: 335, failed: 270 },
  { date: "2024-05-12", successful: 197, failed: 240 },
  { date: "2024-05-13", successful: 197, failed: 160 },
  { date: "2024-05-14", successful: 448, failed: 490 },
  { date: "2024-05-15", successful: 473, failed: 380 },
  { date: "2024-05-16", successful: 338, failed: 400 },
  { date: "2024-05-17", successful: 499, failed: 420 },
  { date: "2024-05-18", successful: 315, failed: 350 },
  { date: "2024-05-19", successful: 235, failed: 180 },
  { date: "2024-05-20", successful: 177, failed: 230 },
  { date: "2024-05-21", successful: 82, failed: 140 },
  { date: "2024-05-22", successful: 81, failed: 120 },
  { date: "2024-05-23", successful: 252, failed: 290 },
  { date: "2024-05-24", successful: 294, failed: 220 },
  { date: "2024-05-25", successful: 201, failed: 250 },
  { date: "2024-05-26", successful: 213, failed: 170 },
  { date: "2024-05-27", successful: 420, failed: 460 },
  { date: "2024-05-28", successful: 233, failed: 190 },
  { date: "2024-05-29", successful: 78, failed: 130 },
  { date: "2024-05-30", successful: 340, failed: 280 },
  { date: "2024-05-31", successful: 178, failed: 230 },
  { date: "2024-06-01", successful: 178, failed: 200 },
  { date: "2024-06-02", successful: 470, failed: 410 },
  { date: "2024-06-03", successful: 103, failed: 160 },
  { date: "2024-06-04", successful: 439, failed: 380 },
  { date: "2024-06-05", successful: 88, failed: 140 },
  { date: "2024-06-06", successful: 294, failed: 250 },
  { date: "2024-06-07", successful: 323, failed: 370 },
  { date: "2024-06-08", successful: 385, failed: 320 },
  { date: "2024-06-09", successful: 438, failed: 480 },
  { date: "2024-06-10", successful: 155, failed: 200 },
  { date: "2024-06-11", successful: 92, failed: 150 },
  { date: "2024-06-12", successful: 492, failed: 420 },
  { date: "2024-06-13", successful: 81, failed: 130 },
  { date: "2024-06-14", successful: 426, failed: 380 },
  { date: "2024-06-15", successful: 307, failed: 350 },
  { date: "2024-06-16", successful: 371, failed: 310 },
  { date: "2024-06-17", successful: 475, failed: 520 },
  { date: "2024-06-18", successful: 107, failed: 170 },
  { date: "2024-06-19", successful: 341, failed: 290 },
  { date: "2024-06-20", successful: 408, failed: 450 },
  { date: "2024-06-21", successful: 169, failed: 210 },
  { date: "2024-06-22", successful: 317, failed: 270 },
  { date: "2024-06-23", successful: 480, failed: 530 },
  { date: "2024-06-24", successful: 132, failed: 180 },
  { date: "2024-06-25", successful: 141, failed: 190 },
  { date: "2024-06-26", successful: 434, failed: 380 },
  { date: "2024-06-27", successful: 448, failed: 490 },
  { date: "2024-06-28", successful: 149, failed: 200 },
  { date: "2024-06-29", successful: 103, failed: 160 },
  { date: "2024-06-30", successful: 446, failed: 400 },
]

// const chartConfig = {
//   visitors: {
//     label: "Api Requests",
//   },
//   successful: {
//     label: "Successful Requests",
//     color: "hsl(var(--chart-1))",
//   },
//   failed: {
//     label: "Failed Requests",
//     color: "hsl(var(--chart-2))",
//   },
// } satisfies ChartConfig

const chartConfig = {
  visitors: { label: "API Requests" },
  successful: { label: "Successful Requests", color: "#43A047" }, // Green
  redirected: { label: "Redirected Requests", color: "#FFA500" }, // Orange
  clientErrors: { label: "Client Errors", color: "#E53935" }, // Red
  serverErrors: { label: "Server Errors", color: "#8B0000" }, // Dark Red
} satisfies ChartConfig;

export function ChartCardShimmer() {
  return (
    <Card className="overflow-hidden bg-white shadow-lg rounded-xl border border-gray-100">
      <CardHeader className="flex items-center gap-2 space-y-0 border-b py-5 sm:flex-row">
        <div className="grid flex-1 gap-1 text-center sm:text-left">
        
          <div className="h-6 w-1/2 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 rounded-md animate-shimmer" />
         
          <div className="h-4 w-3/4 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 rounded-md animate-shimmer mt-2" />
        </div>
       
        <div className="h-10 w-[160px] bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 rounded-lg animate-shimmer sm:ml-auto" />
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
      
        <div className="aspect-auto h-[250px] w-full bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 rounded-md animate-shimmer" />
      </CardContent>
    </Card>
  );
}

export function DeveloperKeyChart({ initialData }: DeveloperApiKeyChartProps) {
  const [timeRange, setTimeRange] = React.useState<"5min" | "15min" | "1h" | "24h" | "7d" | "30d" | "90d" | "all">("7d");

  const _filteredData = chartData.filter((item) => {
    const date = new Date(item.date)
    const referenceDate = new Date("2024-06-30")
    let daysToSubtract = 90
    if (timeRange === "30d") {
      daysToSubtract = 30
    } else if (timeRange === "7d") {
      daysToSubtract = 7
    }
    const startDate = new Date(referenceDate)
    startDate.setDate(startDate.getDate() - daysToSubtract)
    return date >= startDate
  })

  const filteredData = React.useMemo(() => {
    const now = new Date();
    let startDate: Date;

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
        startDate = subDays(now, 90);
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

  const hasSuccessful = filteredData.some((item) => item.successful > 0);
  const hasRedirected = filteredData.some((item) => item.redirected > 0);
  const hasClientErrors = filteredData.some((item) => item.clientErrors > 0);
  const hasServerErrors = filteredData.some((item) => item.serverErrors > 0);

  return (
    <Card>
      <CardHeader className="flex items-center gap-2 space-y-0 border-b py-5 sm:flex-row">
        <div className="grid flex-1 gap-1 text-center sm:text-left">
          <CardTitle>Api Requests - Interactive</CardTitle>
          <CardDescription>
            Showing total Api Requests for the selected period.
          </CardDescription>
        </div>
        <Select 
            value={timeRange} 
            onValueChange={
                (value: string) => setTimeRange(value as "5min" | "15min" | "1h" | "24h" | "7d" | "30d" | "90d" | "all")
            }>
          <SelectTrigger className="w-[160px] rounded-lg sm:ml-auto" aria-label="Select a value">
            <SelectValue placeholder="Last 24 Hours" />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="5min" className="rounded-lg">Last 5 Minutes</SelectItem>
            <SelectItem value="15min" className="rounded-lg">Last 15 Minutes</SelectItem>
            <SelectItem value="1h" className="rounded-lg">Last 1 Hour</SelectItem>
            <SelectItem value="24h" className="rounded-lg">Last 24 Hours</SelectItem>
            <SelectItem value="7d" className="rounded-lg">Last 7 Days</SelectItem>
            <SelectItem value="30d" className="rounded-lg">Last 30 Days</SelectItem>
            <SelectItem value="90d" className="rounded-lg">Last 90 Days</SelectItem>
            <SelectItem value="all" className="rounded-lg">All Time</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <AreaChart data={filteredData}>
            {/* <defs>
              <linearGradient id="fillDesktop" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="#43A047"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="#43A047"
                  stopOpacity={0.1}
                />
              </linearGradient>
              <linearGradient id="fillMobile" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="#E53935"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="#E53935"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs> */}
            <defs>
              <linearGradient id="fillSuccessful" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#43A047" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#43A047" stopOpacity={0.1} />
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
                  return format(date, "HH:mm"); // Show time for short ranges
                } else if (timeRange === "24h" || timeRange === "7d") {
                  return format(date, "MMM d HH:mm"); // Show date and time for medium ranges
                }
                return format(date, "MMM d"); // Show only date for longer ranges
              }}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(value) => {
                    const date = new Date(value);
                    if (timeRange === "5min" || timeRange === "15min" || timeRange === "1h") {
                      return format(date, "HH:mm"); // Show time for short ranges
                    } else if (timeRange === "24h" || timeRange === "7d") {
                      return format(date, "MMM d HH:mm"); // Show date and time for medium ranges
                    }
                    return format(date, "MMM d");
                  }}
                  indicator="dot"
                />
              }
            />
            {hasSuccessful && (
              <Area
                dataKey="successful"
                type="natural"
                fill="url(#fillSuccessful)"
                stroke="#43A047"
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
