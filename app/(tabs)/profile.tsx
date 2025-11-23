import MovieCards from '@/components/MovieCards';
import { icons } from '@/constants/icons';
import React from 'react';
import { FlatList, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// MOCK DATA
const MOCK_USER = {
  name: "Guilherme Dev",
  handle: "@gui_code",
  avatar: "https://github.com/shadcn.png",
  stats: { liked: 12, disliked: 5 }
};

const MOCK_LIKED_MOVIES = [
  { id: 1, title: "Scream VI", poster_path: "/wDWwtvkRRlgTiUr6TyLSMX8FCuZ.jpg", vote_average: 9.0 },
  { id: 2, title: "Ghosted", poster_path: "/liLN69YgoovHVgmlHJ876PKi5Yi.jpg", vote_average: 8.8 },
  { id: 3, title: "The Super Mario Bros. Movie", poster_path: "/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg", vote_average: 9.2 },
  { id: 4, title: "Evil Dead Rise", poster_path: "/mIBCtPvKZQlxubxKMeViO2UrP3q.jpg", vote_average: 8.5 },
];

const MOCK_DISLIKED_MOVIES = [
  { id: 10, title: "Ant-Man and the Wasp: Quantumania", poster_path: "/ngl2FKBlU4fhbdsrtdom9LVLBXw.jpg", vote_average: 2.8 },
  { id: 11, title: "The Flash", poster_path: "/5aZoKcR8VxYWhiENYOUg6ooGbc8.jpg", vote_average: 3.5 },
  { id: 12, title: "Shazam! Fury of the Gods", poster_path: "/2VK4d3mqqTc7LVZLnLPeRiPaJ71.jpg", vote_average: 3.0 },
];

const Profile = () => {
  return (
    <SafeAreaView className="flex-1 bg-primary">
      <ScrollView 
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View className="items-center mt-10 px-4">
          <View className="border-2 border-secondary rounded-full p-1">
            <Image source={{ uri: MOCK_USER.avatar }} className="w-28 h-28 rounded-full" />
          </View>
          
          <Text className="text-white text-2xl font-bold mt-4">{MOCK_USER.name}</Text>
          <Text className="text-gray-400 text-base">{MOCK_USER.handle}</Text>

          <View className="flex-row mt-6 space-x-8">
            <View className="items-center">
              <Text className="text-white font-bold text-xl">{MOCK_USER.stats.liked}</Text>
              <Text className="text-gray-400 text-sm">Curtidos</Text>
            </View>
            <View className="w-[1px] h-full bg-gray-700" />
            <View className="items-center">
              <Text className="text-white font-bold text-xl">{MOCK_USER.stats.disliked}</Text>
              <Text className="text-gray-400 text-sm">Não Curtidos</Text>
            </View>
          </View>
          
          <TouchableOpacity className="mt-6 bg-gray-800 px-6 py-2 rounded-lg border border-gray-700">
            <Text className="text-white font-semibold">Editar Perfil</Text>
          </TouchableOpacity>
        </View>

        {/* LISTA DE CURTIDOS */}
        <View className="mt-10 px-5">
          <View className="flex-row items-center mb-4 gap-x-2">
             <Image source={icons.star} className="w-5 h-5" tintColor="#FF5A5F" />
             <Text className="text-white text-lg font-bold">Filmes que amei</Text>
          </View>
          
          <FlatList 
            horizontal
            data={MOCK_LIKED_MOVIES}
            keyExtractor={(item) => item.id.toString()}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              // SOLUÇÃO DO TAMANHO (O TRUQUE):
              // 1. Container externo define o espaço na lista (w-32 = 128px) e esconde o excesso (overflow-hidden).
              // 2. Container interno (w-[400px]) força o MovieCards (que é 30%) a renderizar com ~120px de largura.
              <View className="w-32 mr-4 overflow-hidden">
                 <View className="w-[400px]">
                    <MovieCards {...item} />
                 </View>
              </View>
            )}
          />
        </View>

        {/* LISTA DE NÃO CURTIDOS */}
        <View className="mt-8 px-5">
          <View className="flex-row items-center mb-4 gap-x-2">
             {/* SOLUÇÃO DO WARNING: Wrapper View com rotate-180 em vez de colocar na Image */}
             <View className="rotate-180">
                <Image source={icons.play} className="w-5 h-5" tintColor="#A0A0A0" />
             </View>
             <Text className="text-white text-lg font-bold">Não foi pra mim</Text>
          </View>

          <FlatList 
            horizontal
            data={MOCK_DISLIKED_MOVIES}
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
        </View>

      </ScrollView>
    </SafeAreaView>
  )
}

export default Profile