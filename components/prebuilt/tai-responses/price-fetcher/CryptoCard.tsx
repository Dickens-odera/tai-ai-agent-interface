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
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price)
  }

  const formatChange = (change: number) => {
    return change.toFixed(2)
  }

  return (
    <Card className="w-full max-w-sm bg-gradient-to-br from-purple-700 to-orange-500 text-white shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-2xl font-bold">{name}</CardTitle>
        {/* <Bitcoin className="h-6 w-6 text-yellow-300" /> */}
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold">{formatPrice(price)}</div>
        <p className="text-xs text-gray-200">
          {symbol} •
          <span className={change24h >= 0 ? "text-green-300" : "text-red-300"}>
            {" "}
            {change24h >= 0 ? "+" : ""}
            {formatChange(change24h)}%
          </span>
        </p>
      </CardContent>
      {/* <CardFooter>
        <Button className="w-full bg-white text-purple-700 hover:bg-gray-200 hover:text-purple-800 transition-colors">
          Trade
        </Button>
      </CardFooter> */}
    </Card>
  )
}

