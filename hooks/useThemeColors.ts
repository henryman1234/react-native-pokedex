import { useColorScheme } from "react-native";
import { Colors } from "../constants/Colors";

export function useThemeColors () {
    const colors = useColorScheme() ?? 'light';
    return  Colors[colors]
}