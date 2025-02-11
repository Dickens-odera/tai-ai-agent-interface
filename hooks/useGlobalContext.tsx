import { useContext } from "react";

import { GlobalContext } from "@/context/GlobalContext";

export const useGlobalContext = () => {
    const context = useContext(GlobalContext);

    if(!context){
        throw new Error("Global context is missing.")
    }

    return context;
}