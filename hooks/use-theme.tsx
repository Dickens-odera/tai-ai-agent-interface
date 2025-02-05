import { useTheme } from "next-themes";

export const useCheckTheme = ()=>{
    const { theme } = useTheme();
    return theme;
}