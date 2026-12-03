import React from "react";
import { Image, Pressable, StyleSheet, View, ViewStyle } from "react-native";
import Card from "../Card";
import ThemedText from "../ThemedText";
import { getPokemonArtwork } from "../../Functions/Pokemon";
import { useThemeColors } from "../../hooks/useThemeColors";
import { Link } from "expo-router";

type Props = {
    id: number,
    name: string,
    style?: ViewStyle
}
export default function PokemonCard ({id,name, style}:Props) {
    const colors = useThemeColors()
    return (
        <Link href={{pathname: "/pokemon/[id]", params: {id: id}}} asChild>
            <Pressable  style={style}  android_ripple={{color: colors.tint, foreground: true}}>
                <Card style={[styles.card]}>
                    <ThemedText  style={styles.id} variant="caption" color="grayDark">#{id.toString().padStart(3 ,"0")}</ThemedText>
                    <Image
                        aria-label="Artwork du pokemon"
                        source={{uri: getPokemonArtwork(id)}}
                        style={{height: 72, width: 72}}
                    />
                    <ThemedText>{name}</ThemedText>
                    <View style={[{backgroundColor: colors.grayBackgroud}, styles.shadow]}/>
                </Card>
            </Pressable>
        </Link>
    )
}

const styles = StyleSheet.create({
    card: {
        alignItems: "center",
        padding: 4,
        position: "relative"
    },
    id: {
        alignSelf: "flex-end"
    },
    shadow: {
        position: "absolute",
        borderRadius: 7,
        bottom: 0,
        left: 0,
        right: 0,
        width: '100%',
        height: 44,
        zIndex: -2
    }
})