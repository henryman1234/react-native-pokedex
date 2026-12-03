import { View, ViewProps, ViewStyle } from "react-native";

type Props = ViewProps & {
    gap?: number
}

const Row = ({gap, style, ...rest}:Props) => {
    return (
        <View style={[rowStyle, gap ? {gap:  gap} : undefined, style]}  {...rest}/>
    )
}

const rowStyle= {
    flexDirection: "row",
    alignItems: "center"
} satisfies ViewStyle

export default Row