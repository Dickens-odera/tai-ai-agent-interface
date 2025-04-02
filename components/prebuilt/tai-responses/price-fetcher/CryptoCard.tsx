import { Bitcoin } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface CryptoCardProps {
  name: string
  symbol: string
  price: number
  change24h: number
}

export default function CryptoCard({ name, symbol, price, change24h }: CryptoCardProps) {
  if(!price){
    return null;
  }
  
  const formatPrice = (price: number) => {
    if(price !=undefined || price != null){
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(price)
    }

    return 0;
  }

  const formatChange = (change: number) => {
    if (change != undefined || change != null) {
      return change.toFixed(2)
    }
    return 0
  }

  return (
    <Card className="w-full max-w-sm  overflow-hidden shadow-lg rounded-xl border border-gray-50 dark:border-gray-800 bg-white dark:bg-black"
    //bg-gradient-to-br from-purple-700 to-orange-500
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-2xl font-bold">{name}</CardTitle>
        {/* <Bitcoin className="h-6 w-6 text-yellow-300" /> */}
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold">{formatPrice(price)}</div>
        <p className="text-xs dark:text-gray-200">
          {symbol} •
          <span className={change24h >= 0 ? "text-green-600 dark:text-green-300" : "text-red-300"}>
            {" "}
            {change24h >= 0 ? "+" : "-"}
            {formatChange(change24h)}%
          </span>
        </p>
      </CardContent>
    </Card>
  )
}

