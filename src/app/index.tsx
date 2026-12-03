import { Link } from "expo-router";
import React, { useState } from "react";
import { ActivityIndicator, FlatList, Image, StyleSheet, Text, View } from "react-native";
import ThemedText from "../../components/ThemedText";
import { useThemeColors } from "../../hooks/useThemeColors";
import Row from "../../components/Row";
import { SafeAreaView } from "react-native-safe-area-context";
import Card from "../../components/Card";
import PokemonCard from "../../components/pokemon/PokemonCard";
import { useFetchQuery, useInfiniteFetchQuery } from "../../hooks/useFetchQuery";
import { getPokemonId } from "../../Functions/Pokemon";
import SearchBar from "../../components/SearchBar";
import SortButton from "../../components/SortButton";


export default function Index ()  {

  const colors = useThemeColors()
  const Randomokemons  =  Array.from({length: 35}, (_, k:number) => ({
    id: k + 1,
    name: "Pokemon-name" 
  }))
  // const {data, isFetching} = useFetchQuery("/pokemon?limit=50") 
  // const pokemons = data?.results ??  [];
  const {data, isFetching, fetchNextPage} = useInfiniteFetchQuery("/pokemon?limit=200") 
  const pokemons = data?.pages?.flatMap((page) => page.results.map((p) => ({name: p.name, id: getPokemonId(p.url)})))
  const [search, setSearch] = useState("")
  const [sortkey, setSortKey] = useState<"id" | "name">("id")
  const filteredPokemons = [...(search ? pokemons?.filter(
    (pokemon) => 
      pokemon.name.includes(search.toLowerCase()) || 
      pokemon.id.toString() === search) ?? []
      : pokemons ?? []
    )
  ].sort((a, b) => a[sortkey] < b[sortkey] ? -1 : 1)
  

  return (
    <SafeAreaView style={[styles.container, {backgroundColor: colors.tint}]}>

      {/* Header */}
      <Row gap={16} style={styles.header}>
        <Image
          aria-label="Logo de l'app"
          source={require("@/assets/images/favicon.png")}
          style={{height: 35, width: 35}}
        />
        <ThemedText variant="headline" color="grayWhite">Pokédex</ThemedText>
      </Row>

      {/* Searchbar */}
      <Row gap={16} style={styles.search}>
        <SearchBar value={search}  onChange={setSearch}/>
        <SortButton value={sortkey} onChange={setSortKey}/> 
      </Row>


      {/* Card */}
      <Card  style={styles.body}>
        <FlatList
          data={filteredPokemons}
          numColumns={3}
          columnWrapperStyle={styles.gridGap}
          contentContainerStyle={[styles.gridGap, styles.list]}
          renderItem={({item}) => 
            <PokemonCard id={item.id}  name={item.name}  style={{flex: 1/3}}/>
          }
          ListFooterComponent={isFetching ? <ActivityIndicator color={colors.tint}/>: undefined}
          onEndReached={search ? undefined : ()=>fetchNextPage()}
          keyExtractor={(item) => item.id.toString()}
        />
      </Card>

      
      
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 4,
    flex: 1,
  },
  header: {
    paddingHorizontal: 12,
    paddingVertical: 8
  },
  search: {
    paddingHorizontal: 12
  },
  body: {
    flex: 1,
    marginTop: 16
  },
  gridGap: {
    gap: 8
  },
  list: {
    padding: 12
  }
})