import React from "react";
import { Colors } from "../constants/Colors";
import { StyleSheet, View, ViewStyle } from "react-native";
import ThemedText from "./ThemedText";
import { useThemeColors } from "../hooks/useThemeColors";

type Props = {
    name: keyof typeof Colors["type"]
}

export default function PokemonType ({name}:Props) {
    const colors = useThemeColors()
    return (
        <View style={[rootStyle, {backgroundColor: Colors.type[name]}]}>
            <ThemedText variant="subtitle3" color="grayWhite" style={{textTransform: "capitalize"}}>{name}</ThemedText>
        </View>
    )
}

const rootStyle = {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8
} satisfies ViewStyle

