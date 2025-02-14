import { getTopPerformingMarketsByMarketCap } from "@/actions/markets";
import { auth } from "@clerk/nextjs/server";

export async function GET(){
    const user = await auth();

    if(!user || !user.userId){
        return Response.json("Unauthorized", { status: 401 })
    }

    const markets = await getTopPerformingMarketsByMarketCap();

    if(!markets){
        return Response.json("Something went wrong", { status: 400 })
    }

    return Response.json(markets, { status: 200 });
}