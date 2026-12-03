import  React from "react"
import { View, ViewProps, ViewStyle } from "react-native"
import { useThemeColors } from "../hooks/useThemeColors"
import { Shadows } from "../constants/Shadows"

type  Props = ViewProps

const Card = ({style, ...rest}: Props) => {
    const colors = useThemeColors()
    return (
        <View  style={[root, {backgroundColor: colors.grayWhite},  style ]} {...rest}/>
    )
}

const root = {
    borderRadius: 8,
    overflow: "hidden",
    padding: 4,
    ...Shadows.dp2
} satisfies  ViewStyle


export default Card