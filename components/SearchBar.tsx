import React from "react";
import { Image, TextInput, View , StyleSheet} from "react-native";
import Row from "./Row";
import { useThemeColors } from "../hooks/useThemeColors";

type Props = {
    value: string,
    onChange:  (v: string) => void
}

export default function SearchBar ({value, onChange}:Props) {
    const colors = useThemeColors()
    return (
        <Row style={[styles.root, {backgroundColor: colors.grayWhite}]}>
            <Image
                aria-label="Icone de recherche"
                source={require("@/assets/images/search.svg")}
                style={{height: 14, width: 14}}
            />
            <TextInput focusable={false} value={value} onChangeText={onChange}  style={styles.input}/>
        </Row>
    )
}

const styles = StyleSheet.create({
    root: {
        height: 32,
        flex: 1,
        borderRadius: 16,
        padding: 12
    },
    input: {
        borderWidth: 0,
        outlineWidth: 0,
        flex: 1,
    }
})