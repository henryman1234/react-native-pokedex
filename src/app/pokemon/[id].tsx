import { useLocalSearchParams, useRouter } from "expo-router";
import { useSearchParams } from "expo-router/build/hooks/useSearchParams.js";
import React, { useCallback } from "react";
import { View , Text, Image, StyleSheet, Pressable} from "react-native";
import RootView from "../../../components/RootView";
import Row from "../../../components/Row";
import ThemedText from "../../../components/ThemedText";
import { useThemeColors } from "../../../hooks/useThemeColors";
import { useFetchQuery } from "../../../hooks/useFetchQuery";
import { Colors } from "../../../constants/Colors";
import { basePokemonStats, formatSize, formatWeight, getPokemonArtwork, getPokemonId } from "../../../Functions/Pokemon";
import Card from "../../../components/Card";
import PokemonType from "../../../components/PokemonType";
import PokemonSpec from "../../../components/PokemonSpec";
import PokemonStat from "../../../components/PokemonStat";
import Animated, { useSharedValue, withSpring } from "react-native-reanimated";
import {useAudioPlayer} from "expo-audio"


export  default function  SinglePokemon () {
    const params = useLocalSearchParams() as {id: string | number}
    const colors = useThemeColors()
    const {data:pokemon} = useFetchQuery("/pokemon/[id]",  {id: params.id})
    const {data:species} = useFetchQuery("/pokemon-species/[id]",  {id: params.id})
    const router = useRouter()
    const mainType = pokemon?.types[0].type.name
    const colorType = mainType ? Colors.type[mainType] : colors.tint
    const id = parseInt(params.id.toString(),  10)
    const types = pokemon?.types ??  [];
    const bio = species?.flavor_text_entries.find((entry) => entry.language.name ===  "en")
        ?.flavor_text.replaceAll("\n", ". ")
    const statShortname = (name:string): string => {
        return name
            .replaceAll("defense", "DEF")
            .replaceAll("attack", "ATK")
            .replaceAll("speed", "SPD")
            .replaceAll("special", "S")
            .replaceAll("special-attack", "SATK")
            .replaceAll("special-defense", "SDEF")
            .toUpperCase()
    }
    const top = useSharedValue(0)
    const stats = pokemon?.stats ?? basePokemonStats
    const player = useAudioPlayer(pokemon?.cries.latest ??  null)
    const handlePokemonCry = useCallback(() => {
        if (!pokemon?.cries.latest) {
            return
        }
        player.seekTo(0)
        player.play()
    }, [pokemon?.cries.latest, player])
    const onPrevious = () =>   {
        router.replace({pathname: "/pokemon/[id]", params:{id: Math.max(id -1, 1) }})
    }
    const onNext = ( ) => {
        router.replace({pathname: "/pokemon/[id]", params: {id: Math.min(id + 1, 200)}})
    }

    return(
        <RootView  backgroudColor={colorType} >
            <View>
                <Image
                    source={require("@/assets/images/favicon.png")}
                    style={[{width:208, height: 208}, styles.pokeball]}
                    aria-label="Pokeball de la page"
                />
                <Row style={styles.header}>
                    <Pressable onPress={() => {
                        if (router.canGoBack()) {
                            router.back()
                        }
                        router.replace("/")

                    }}>
                        <Row gap={8}>
                            <Image
                                style={{height: 25,width: 25, }}
                                aria-label="fleche de retour"
                                source={require("@/assets/images/left.svg")}
                            />
                            <ThemedText variant="headline" color="grayWhite">{pokemon?.name}</ThemedText>
                        </Row>
                    </Pressable>
                    
                    <ThemedText variant="subtitle2" color="grayWhite">#{params.id.toString().padStart(3, "0")}</ThemedText>
                </Row>
                <View  style={styles.body}>
                    <Row style={styles.imageRow}>

                        {id === 1 ? <View style={{height:50, width: 50}}></View> :<Pressable  onPress={onPrevious}>
                        <Image
                            style={{height: 50, width:50}}
                            source={require("@/assets/images/prev.svg")}
                            aria-label="Fleche gauche"
                        />
                        </Pressable>}


                    <Pressable  onPress={handlePokemonCry}>
                        <Animated.Image
                            aria-label="Artwork du pokemon"
                            source={{uri: getPokemonArtwork(id)}}
                            style={{...styles.artwork}}
                        />
                    </Pressable>

                    {id === 200 ? <View style={{height: 50, width: 50}}></View> : <Pressable  onPress={onNext}>
                    <Image
                        style={{height: 50, width: 50}}
                        source={require("@/assets/images/next.svg")}
                        aria-label="Fleche droite"
                    />
                    </Pressable>}

                    </Row>
                    <Card style={[styles.card, {paddingTop: 60}]}>
                        <Row style={{justifyContent: "center", gap: 16, height: 20}}>
                            {types.map((type) => <PokemonType key={type?.type.name} name={type?.type.name}/>)}
                        </Row>
                        <ThemedText style={[{color: colorType}, styles.about]} variant="subtitle1">About</ThemedText>
                        <Row gap={50}  style={{marginVertical: 8}}>
                            <PokemonSpec style={{borderStyle: "solid", borderRightWidth: 1,borderColor: colors.grayLight}} description="Weight" title={formatWeight(pokemon?.weight)} image={require("@/assets/images/weight.svg")} />
                            <PokemonSpec style={{borderStyle: "solid", borderRightWidth: 1,borderColor: colors.grayLight}} description="Height" title={formatSize(pokemon?.height)} image={require("@/assets/images/width.svg")} />
                            <PokemonSpec description="Moves" title={pokemon?.moves.slice(0, 2).map((m) => m.move.name).join("\n")}  />
                        </Row>
                        <ThemedText style={{textAlign: "center"}}>{bio}</ThemedText>
                        <ThemedText style={{color: colorType, marginVertical: 8}} variant="subtitle1">
                            Base_stats
                        </ThemedText>
                        <View style={{alignSelf: "stretch"}}>
                            {stats?.map((stat) => <PokemonStat key={stat?.stat.name} value={stat?.base_stat} name={statShortname(stat?.stat.name)} color={colorType}/>)}
                        </View>
                    </Card>
                </View>
            </View>
        </RootView>
    )
}

const styles = StyleSheet.create({
    header: {
        margin: 20,
        justifyContent: "space-between"
    },
    pokeball: {
        right: 8,
        position: "absolute",
        opacity: 0.1,
        top: 8
    },
    imageRow: {
        position: "absolute",
        flex:1,
        justifyContent: "space-between",
        left: 0,
        right: 0,
        zIndex: 2,
        paddingHorizontal: 20,
        top: -160,
    },
    artwork: {
        zIndex: 2,
        width: 210,
        height: 210
    },
    body: {
        marginTop: 144
    },
    card: {
        paddingHorizontal: 30,
        paddingTop: 60,
        alignItems:"center",
        paddingBottom: 20
    },
    about: {
        marginVertical: 8
    }
})