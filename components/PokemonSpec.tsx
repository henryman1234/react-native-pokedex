import React from "react"
import { ImageSourcePropType, View, ViewProps, Image, StyleSheet } from "react-native"
import Row from "./Row"
import ThemedText from "./ThemedText"

type Props = ViewProps &   {
    title?: string,
    description?:  string,
    image?:  ImageSourcePropType
}
export default function PokemonSpec ({title, description, image,style, ...rest}: Props) {
    return (
        <View style={[styles.root, style]}  {...rest}>
            <Row  style={styles.row}>
                {Image &&  <Image
                    style={{height: 16, width: 16}}
                    source={image}
                    aria-label="Icone de la perfromance"
                />}
                <ThemedText >{title}</ThemedText>
            </Row>
            <ThemedText variant="caption" color="grayMedium">{description}</ThemedText>
        </View>
    )
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        alignItems: "center",
        gap: 4
    },
    row: {
        height: 32,
        alignItems: "center"
    }
})