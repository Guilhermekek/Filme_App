import MovieCards from '@/components/MovieCards';
import { icons } from '@/constants/icons';
import { images } from '@/constants/images';
import { useMoviePreferences } from '@/utils/moviePreferences';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

const RecommendationML = () => {
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const { likedMovies, dislikedMovies } = useMoviePreferences();

  const handleGenerateRecommendations = async () => {

    if (likedMovies.length === 0) {
        Alert.alert(
            "Lista Vazia", 
            "Por favor, curta alguns filmes na aba de Busca primeiro para que a IA possa entender seu gosto!"
        );
        return;
    }

    setLoading(true);
    setHasSearched(true);
    setRecommendations([]);

    try {
      const likedTitles = likedMovies.map(m => m.title);
      const dislikedTitles = dislikedMovies.map(m => m.title);

      console.log("Enviando perfil real para o servidor...");
      console.log("Gostos:", likedTitles);
      console.log("Desgostos:", dislikedTitles);

      // CHAMADA PARA A API
      const response = await fetch('http://10.0.2.2:3333/recommendations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          filmes: likedTitles,
          dislikes: dislikedTitles 
        }),
      });

      const data = await response.json();
      console.log("Resposta recebida:", data.length, "filmes");

      if (response.ok) {
        setRecommendations(data);
      } else {
        Alert.alert("Erro", "Ocorreu um erro ao gerar recomendações.");
      }

    } catch (error) {
      console.error("Erro de conexão:", error);
      Alert.alert("Erro de Conexão", "Verifique se o servidor backend está rodando na porta 3333.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-jetBlack">
      <Image source={images.bg} className="absolute w-full h-full opacity-20" resizeMode="cover" />

      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
        
        {/* CABEÇALHO */}
        <View className="px-5 mt-6 mb-4">
            <Text className="text-white text-2xl font-bold text-center">
                IA <Text className="text-yellow-400">Recommender</Text>
            </Text>
            <Text className="text-gray-400 text-center text-sm mt-1">
                Descubra filmes baseados no seu DNA cinematográfico
            </Text>
        </View>

        {/* ESTADO INICIAL (SEM BUSCA) */}
        {!loading && !hasSearched && (
            <View className="flex-1 justify-center items-center mt-20 px-6">
                <View className="w-40 h-40 bg-gray-800/50 rounded-full items-center justify-center mb-8 border border-gray-700">
                    <Image source={icons.robot} className="w-20 h-20" tintColor="#FF9C01" />
                </View>
                
                <Text className="text-white text-center text-lg font-medium mb-2">
                    Pronto para a mágica?
                </Text>
                
                {likedMovies.length > 0 ? (
                    <Text className="text-gray-400 text-center text-sm mb-8 px-4">
                        O algoritmo usará os <Text className="text-white font-bold">{likedMovies.length} filmes</Text> que você curtiu ({likedMovies[0].title} e outros) para encontrar joias escondidas.
                    </Text>
                ) : (
                    <Text className="text-gray-400 text-center text-sm mb-8 px-4">
                        Você ainda não curtiu nenhum filme. Vá para a busca e marque seus favoritos!
                    </Text>
                )}

                <TouchableOpacity 
                    onPress={handleGenerateRecommendations}
                    className={`w-full py-4 rounded-xl items-center shadow-lg ${likedMovies.length > 0 ? 'bg-secondary shadow-secondary/50' : 'bg-gray-600'}`}
                    disabled={likedMovies.length === 0}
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
                <Text className="text-gray-500 mt-2 text-sm">Comparando com sua lista de {likedMovies.length} filmes...</Text>
             </View>
        )}

        {/* RESULTADOS */}
        {!loading && recommendations.length > 0 && (
            <View className="px-4">
                
                {/* 1. HERO CARD (MELHOR COMBINAÇÃO) */}
                <View className="mb-8 mt-4">
                    <Text className="text-white text-lg font-bold mb-3">✨ Melhor Combinação</Text>
                    <View className="flex-row bg-gray-800/60 rounded-xl p-3 border border-gray-700">
                        <Image 
                            source={{ 
                              uri: recommendations[0].poster_path 
                                ? `${TMDB_IMAGE_BASE}${recommendations[0].poster_path}`
                                : "https://placehold.co/600x400/1a1a1a/FFFFFF.png"
                            }} 
                            className="w-[100px] h-[150px] rounded-lg bg-gray-700"
                            resizeMode="cover"
                        />
                        <View className="flex-1 ml-4 justify-center">
                            {/* Match Badge */}
                            <View className="bg-black/60 self-start px-3 py-1 rounded-full mb-2 border border-yellow-500/50">
                                <Text className="text-yellow-400 font-bold text-xs">
                                    {recommendations[0].match}% MATCH
                                </Text>
                            </View>
                            
                            <Text className="text-white text-xl font-bold mb-1" numberOfLines={2}>
                                {recommendations[0].title}
                            </Text>
                            <Text className="text-gray-400 text-sm italic mb-3" numberOfLines={3}>
                                "{recommendations[0].reason}"
                            </Text>
                            
                            <TouchableOpacity className="bg-white/10 py-2 rounded-lg items-center border border-white/20">
                                <Text className="text-white text-sm font-bold">Ver Detalhes</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
                <Text className="text-white text-lg font-bold mb-4">Outras Sugestões</Text>
                
                <FlatList
                    data={recommendations.slice(1)} 
                    numColumns={3}
                    scrollEnabled={false}
                    keyExtractor={(item) => item.id.toString()}
                    columnWrapperStyle={{ gap: 10, marginBottom: 20 }}
                    renderItem={({ item }) => (
                        <View className="w-[31%] mb-4 overflow-hidden">
                             <View className="w-[400px]">
                                {/* Badge de Porcentagem */}
                                <View className="absolute top-1 left-1 z-10 bg-black/80 px-1.5 py-0.5 rounded border border-yellow-500/30">
                                    <Text className="text-yellow-400 text-[10px] font-bold">{item.match}%</Text>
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
        
        {/* ESTADO SEM RESULTADOS */}
        {!loading && hasSearched && recommendations.length === 0 && (
             <View className="flex-1 justify-center items-center mt-20 px-6">
                <Text className="text-gray-400 text-center text-lg">Nenhuma recomendação encontrada.</Text>
                <Text className="text-gray-600 text-sm mt-2 text-center px-8">
                    Tente adicionar mais filmes variados aos seus favoritos e tente novamente.
                </Text>
                <TouchableOpacity onPress={() => setHasSearched(false)} className="mt-6 bg-gray-800 px-6 py-3 rounded-lg">
                  <Text className="text-secondary font-bold">Tentar Novamente</Text>
                </TouchableOpacity>
             </View>
        )}

      </ScrollView>
    </SafeAreaView>
  )
}

export default RecommendationML;