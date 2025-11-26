import MovieCards from '@/components/MovieCards';
import { icons } from '@/constants/icons';
import React from 'react';
import { FlatList, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useMoviePreferences } from '@/utils/moviePreferences';

const USER_INFO = {
  name: "Guilherme Dev",
  handle: "@gui_code",
  avatar: "https://github.com/shadcn.png",
};

const Profile = () => {
  const { likedMovies, dislikedMovies } = useMoviePreferences();

  return (
    <SafeAreaView className="flex-1 bg-jetBlack">
      <ScrollView 
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="items-center mt-10 px-4">
          <View className="border-2 border-secondary rounded-full p-1">
            <Image source={{ uri: USER_INFO.avatar }} className="w-28 h-28 rounded-full" />
          </View>
          
          <Text className="text-white text-2xl font-bold mt-4">{USER_INFO.name}</Text>
          <Text className="text-gray-400 text-base">{USER_INFO.handle}</Text>

          <View className="flex-row mt-6 space-x-8">
            <View className="items-center">
              <Text className="text-white font-bold text-xl">{likedMovies.length}</Text>
              <Text className="text-gray-400 text-sm">Curtidos</Text>
            </View>
            <View className="w-[1px] h-full bg-gray-700" />
            <View className="items-center">
              <Text className="text-white font-bold text-xl">{dislikedMovies.length}</Text>
              <Text className="text-gray-400 text-sm">Não Curtidos</Text>
            </View>
          </View>
          
          <TouchableOpacity className="mt-6 bg-gray-800 px-6 py-2 rounded-lg border border-gray-700">
            <Text className="text-white font-semibold">Editar Perfil</Text>
          </TouchableOpacity>
        </View>

        <View className="mt-10 px-5">
          <View className="flex-row items-center mb-4 gap-x-2">
             <Image source={icons.star} className="w-5 h-5" tintColor="#FF5A5F" />
             <Text className="text-white text-lg font-bold">Filmes que amei ({likedMovies.length})</Text>
          </View>
          
          {likedMovies.length > 0 ? (
            <FlatList 
                horizontal
                data={likedMovies}
                keyExtractor={(item) => item.id.toString()}
                showsHorizontalScrollIndicator={false}
                renderItem={({ item }) => (
                <View className="w-32 mr-4 overflow-hidden">
                    <View className="w-[400px]">
                        <MovieCards {...item} />
                    </View>
                </View>
                )}
            />
          ) : (
            <Text className="text-gray-500 italic">Nenhum filme curtido ainda.</Text>
          )}
        </View>

        <View className="mt-8 px-5">
          <View className="flex-row items-center mb-4 gap-x-2">
             <View className="rotate-180">
                <Image source={icons.play} className="w-5 h-5" tintColor="#A0A0A0" />
             </View>
             <Text className="text-white text-lg font-bold">Não foi pra mim ({dislikedMovies.length})</Text>
          </View>

          {dislikedMovies.length > 0 ? (
            <FlatList 
                horizontal
                data={dislikedMovies}
                keyExtractor={(item) => item.id.toString()}
                showsHorizontalScrollIndicator={false}
                renderItem={({ item }) => (
                <View className="w-32 mr-4 overflow-hidden opacity-60">
                    <View className="w-[400px]">
                        <MovieCards {...item} />
                    </View>
                </View>
                )}
            />
          ) : (
            <Text className="text-gray-500 italic">Nenhum filme descurtido.</Text>
          )}
        </View>

      </ScrollView>
    </SafeAreaView>
  )
}

export default Profile