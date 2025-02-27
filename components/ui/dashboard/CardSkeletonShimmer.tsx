import { Card, CardContent, CardHeader } from "@/components/ui/card"

export default function CardSkeletonShimmer() {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="h-5 w-24 rounded-md bg-muted animate-pulse" />
        <div className="h-4 w-4 rounded-md bg-muted animate-pulse" />
      </CardHeader>
      <CardContent>
        <div className="h-8 w-16 rounded-md bg-muted animate-pulse mb-2" />
        <div className="h-4 w-36 rounded-md bg-muted animate-pulse" />
      </CardContent>
    </Card>
  )
}

