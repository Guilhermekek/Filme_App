import MovieCards from '@/components/MovieCards';
import SearchBar from '@/components/SearchBar';
import { icons } from '@/constants/icons';
import { images } from '@/constants/images';
import { fetchMovies } from "@/services/api";
import { updateSearchCount } from "@/services/appwrite";
import useFetch from "@/services/useFetch";
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { useMoviePreferences } from '@/utils/moviePreferences';

const Search = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const { addToLiked, addToDisliked, isLiked, isDisliked } = useMoviePreferences();

  const {
    data: movies,
    loading,
    error,
    refetch: loadMovies,
    reset,
  } = useFetch(() => fetchMovies({ 
    query: searchQuery
  }), false);

  useEffect(() => {
    const timeoutId = setTimeout(async () => {
      if (searchQuery.trim()) {
        await loadMovies();
      } else {
        reset();
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  useEffect(() => {
    if (movies?.length! > 0 && movies?.[0]) {
      updateSearchCount(searchQuery, movies[0]);
    }
  }, [movies]);

  return (
    <View className="flex-1 bg-jetBlack">
      <Image source={images.bg} className="flex-1 absolute w-full z-0"
        resizeMode="cover" />

      <FlatList 
        data={movies}
        keyExtractor={(item) => item.id.toString()}
        className="px-5"
        numColumns={3}
        columnWrapperStyle={{
          justifyContent: 'center', 
          gap: 16, 
          marginVertical: 16
        }}
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item }) => (
          <View className="w-[30%] relative">

            <View className="w-[100vw] -ml-0"> 
               <MovieCards {...item} />
            </View>

            <View className="absolute top-1 right-1 z-10 flex-row gap-1 bg-black/60 rounded-lg p-1 backdrop-blur-md">
               <TouchableOpacity 
                  onPress={() => addToDisliked(item)}
                  className="p-1"
               >
                  <View>
                    <Image 
                        source={icons.dislike} 
                        className="w-4 h-4" 
                        tintColor={isDisliked(item.id) ? '#A0A0A0' : 'rgba(255,255,255,0.6)'} 
                    />
                  </View>
               </TouchableOpacity>

               {/* BOTÃO GOSTEI */}
               <TouchableOpacity 
                  onPress={() => addToLiked(item)}
                  className="p-1"
               >
                  <Image 
                    source={icons.heart} 
                    className="w-4 h-4" 
                    tintColor={isLiked(item.id) ? '#FF5A5F' : 'rgba(255,255,255,0.6)'} 
                  />
               </TouchableOpacity>
            </View>
          </View>
        )}
        ListHeaderComponent={
          <>
            <View className='w-full flex-row justify-center mt-20 items-center'>
              <Image source={icons.logo} className="w-12 h-10"/>
            </View>
            <View className='my-5'>
              <SearchBar
                placeholder='Search movies ...'
                value={searchQuery}
                onChangeText={(text: string) => setSearchQuery(text)}
              />
            </View>
            {loading && (
              <ActivityIndicator size="large" color="#0000ff" className='my-3'/>
            )}

            {error && (
              <Text className="text-red-500 px-5 my-3">
                Error: {error.message}
              </Text>
            )}

            {!loading && !error && searchQuery.trim() && movies?.length > 0 && (
              <Text className="text-xl text-white font-bold">
                Search Results for{' '}
                <Text className="text-accent">{searchQuery}</Text>
              </Text>
            )}
          </>
        }
        ListEmptyComponent={
          !loading && !error ? (
            <View className='mt-10 px-5'>
              <Text className="text-center text-gray-500">
                {searchQuery.trim() ? 'No movies found' : 'Search for a movie'}
              </Text>
            </View>
          ) : null
        }
      />
    </View>
  )
}

export default Search

const styles = StyleSheet.create({})