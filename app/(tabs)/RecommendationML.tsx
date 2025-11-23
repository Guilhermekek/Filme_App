import MovieCards from '@/components/MovieCards';
import { icons } from '@/constants/icons';
import { images } from '@/constants/images';
import React, { useState } from 'react';
import { ActivityIndicator, FlatList, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// --- MOCK DATA ---
const MOCK_ML_RESULTS = [
  { id: 101, title: "Arrival", poster_path: "/x2FJsf1ElAgr63C3cwpfF70oCdo.jpg", vote_average: 8.9, release_date: "2016-11-11", match: 98, reason: "Porque você gosta de Denis Villeneuve" },
  { id: 102, title: "Blade Runner 2049", poster_path: "/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg", vote_average: 8.5, release_date: "2017-10-06", match: 95, reason: "Visual similar a Interstellar" },
  { id: 103, title: "The Super Mario Bros. Movie", poster_path: "/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg", vote_average: 7.8, release_date: "2015-01-21", match: 91, reason: "Ficção Científica Psicológica" },
  { id: 104, title: "Evil Dead Rise", poster_path: "/mIBCtPvKZQlxubxKMeViO2UrP3q.jpg", vote_average: 8.0, release_date: "2013-12-18", match: 88, reason: "Roteiro aclamado" },
  { id: 105, title: "Dune", poster_path: "/d5NXSklXo0qyIYkgV94XAgMIckC.jpg", vote_average: 8.2, release_date: "2021-09-15", match: 85, reason: "Épico Sci-Fi" },
  { id: 106, title: "Annihilation", poster_path: "/d3qcpNZmbbxsX0j23qE0eLh5U4T.jpg", vote_average: 6.9, release_date: "2018-02-22", match: 82, reason: "Atmosfera similar" },
];

const RecommendationML = () => {
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleGenerateRecommendations = () => {
    setLoading(true);
    setHasSearched(true);
    setRecommendations([]); 

    setTimeout(() => {
      setRecommendations(MOCK_ML_RESULTS);
      setLoading(false);
    }, 2500);
  };

  return (
    <SafeAreaView className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute w-full h-full opacity-20" resizeMode="cover" />

      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
        
        <View className="px-5 mt-6 mb-4">
            <Text className="text-white text-2xl font-bold text-center">
                IA <Text className="text-secondary">Recommender</Text>
            </Text>
            <Text className="text-gray-400 text-center text-sm mt-1">
                Descubra filmes baseados no seu DNA cinematográfico
            </Text>
        </View>

        {/* ESTADO INICIAL */}
        {!loading && !hasSearched && (
            <View className="flex-1 justify-center items-center mt-20 px-6">
                <View className="w-40 h-40 bg-gray-800/50 rounded-full items-center justify-center mb-8 border border-gray-700">
                    <Image source={icons.robot} className="w-20 h-20" tintColor="#FF9C01" />
                </View>
                <Text className="text-white text-center text-lg font-medium mb-8">
                    Nosso algoritmo híbrido analisa seus gostos para encontrar a joia perfeita.
                </Text>
                <TouchableOpacity 
                    onPress={handleGenerateRecommendations}
                    className="bg-secondary w-full py-4 rounded-xl items-center shadow-lg shadow-secondary/50"
                >
                    <Text className="text-primary font-bold text-xl">Gerar Recomendações</Text>
                </TouchableOpacity>
            </View>
        )}

        {/* LOADING */}
        {loading && (
             <View className="flex-1 justify-center items-center mt-32">
                <ActivityIndicator size={60} color="#FF9C01" />
                <Text className="text-white mt-6 font-bold text-lg">Analisando seus favoritos...</Text>
             </View>
        )}

        {/* RESULTADOS */}
        {!loading && recommendations.length > 0 && (
            <View className="px-4">
                {/* TOP 1 - HERO CARD */}
                <View className="mb-8 mt-4">
                    <Text className="text-white text-lg font-bold mb-3">✨ Melhor Combinação</Text>
                    <View className="flex-row bg-gray-800/60 rounded-xl p-3 border border-gray-700">
                        <Image 
                            source={{ uri: `https://image.tmdb.org/t/p/w500${recommendations[0].poster_path}` }} 
                            className="w-[100px] h-[150px] rounded-lg"
                        />
                        <View className="flex-1 ml-4 justify-center">
                            <View className="bg-green-900/60 self-start px-3 py-1 rounded-full mb-2 border border-green-500/30">
                                <Text className="text-green-400 font-bold text-xs">{recommendations[0].match}% MATCH</Text>
                            </View>
                            <Text className="text-white text-xl font-bold mb-1">{recommendations[0].title}</Text>
                            <Text className="text-gray-300 text-sm italic mb-3">"{recommendations[0].reason}"</Text>
                            
                            <TouchableOpacity className="bg-white/10 py-2 rounded-lg items-center border border-white/20">
                                <Text className="text-white text-sm font-bold">Ver Detalhes</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                {/* GRID DE OUTRAS SUGESTÕES - CORRIGIDO IGUAL AO PROFILE */}
                <Text className="text-white text-lg font-bold mb-4">Outras Sugestões</Text>
                
                <FlatList
                    data={recommendations.slice(1)}
                    numColumns={3}
                    scrollEnabled={false}
                    keyExtractor={(item) => item.id.toString()}
                    columnWrapperStyle={{ gap: 10, marginBottom: 20 }} // Espaçamento entre colunas
                    renderItem={({ item }) => (
                        // --- AQUI ESTÁ A CORREÇÃO (IGUAL AO PROFILE.TSX) ---
                        // 1. Container Externo (w-[31%]): Define o tamanho da célula no grid para caber 3.
                        // 2. Container Interno (w-[400px]): Força o MovieCards a calcular 30% de 400px (~120px).
                        <View className="w-[31%] mb-4 overflow-hidden">
                             <View className="w-[400px]">
                                <View className="absolute top-1 left-1 z-10 bg-black/70 px-1 rounded">
                                    <Text className="text-secondary text-[10px] font-bold">{item.match}%</Text>
                                </View>
                                <MovieCards {...item} />
                             </View>
                        </View>
                    )}
                />

                <TouchableOpacity 
                    onPress={handleGenerateRecommendations}
                    className="mt-5 mb-10 bg-gray-800 py-3 rounded-lg border border-gray-600 items-center"
                >
                    <Text className="text-gray-300 font-medium">Gerar Novamente</Text>
                </TouchableOpacity>
            </View>
        )}

      </ScrollView>
    </SafeAreaView>
  )
}

export default RecommendationML