import { Card, CardContent, CardHeader } from "@/components/ui/card"

export default function CardSkeletonShimmer() {
  return (
    <Card className="overflow-hidden shadow-lg rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-black">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 px-6 pt-6">
        <div className="h-5 w-1/3 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-md animate-shimmer" />
        <div className="p-4 h-4 w-4 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-full animate-shimmer" />
      </CardHeader>
      <CardContent className="px-6 pb-6">
        <div className="h-8 w-1/4 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-md animate-shimmer mb-3" />
        <div className="h-4 w-2/3 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-md animate-shimmer" />
      </CardContent>
    </Card>
  );
}

