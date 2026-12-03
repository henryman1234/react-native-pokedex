import { useInfiniteQuery, useQuery } from "@tanstack/react-query"
import { Colors } from "../constants/Colors";

const endpoint = "https://pokeapi.co/api/v2";

type API = {
    "/pokemon?limit=200": {
        count: number,
        next:  string | null,
        results: {name: string, url: string}[]
    },
    "/pokemon/[id]": {
        id: number,
        name: string,
        weight: number,
        height: number,
        moves: {move: {name: string}}[],
        stats: {
            base_stat: number,
            stat: {
                name: string
            }
        }[],
        cries: {
            latest: string
        },
        types: {
            type: {
                name: keyof typeof Colors["type"]
            }
        }[]
    },
    "/pokemon-species/[id]": {
        flavor_text_entries: {
            flavor_text: string,
            language:  {
                name: string
            }
        }[]
    }
}

export const useFetchQuery = <T extends keyof API>(path: T, params?: Record<string, string | number>) => {
    const localUrl =  Object.entries(params ?? {}).reduce((acc, [key, value]) =>  acc.replaceAll(`[${key}]`, value), path)
    return useQuery({
        queryKey: [localUrl],
        queryFn: async ( ) => {
            // wait(1)
            return fetch(endpoint + localUrl, {
                headers: {
                    Accept: "appliction/json; charset=utf-8"
                }
            }).then((r)=> r.json() as Promise<API[T]>)
        }
        
    })
}
export  const useInfiniteFetchQuery = <T extends keyof API>(path: T) => {
    return useInfiniteQuery({
        queryKey: [path],
        initialPageParam: endpoint + path,
        queryFn: async ({pageParam}) => {
            // wait(1);
            return fetch(pageParam, {
                headers: {
                    Accept: "appliction/json; charset=utf-8"
                }
            }).then((r) => r.json() as Promise<API[T]>)
        },
        getNextPageParam: (lastPage) => {
            if ("next" in lastPage) {
                return lastPage.next
            }
            return undefined
        }
    })
}
function wait (duration: number) {
    return new Promise((resove) => setTimeout(resove, duration*1000))
}