import React, { createContext, useContext, useState } from 'react';


export type Movie = {
  id: number;
  title: string;
  poster_path: string | null;
  vote_average: number;
  release_date?: string;
};

type MoviePreferencesContextType = {
  likedMovies: Movie[];
  dislikedMovies: Movie[];
  addToLiked: (movie: Movie) => void;
  addToDisliked: (movie: Movie) => void;
  removeFromLiked: (id: number) => void;
  removeFromDisliked: (id: number) => void;
  isLiked: (id: number) => boolean;
  isDisliked: (id: number) => boolean;
};

const MoviePreferencesContext = createContext<MoviePreferencesContextType>({} as MoviePreferencesContextType);

export const MoviePreferencesProvider = ({ children }: { children: React.ReactNode }) => {
  // Começamos com listas VAZIAS, como você pediu
  const [likedMovies, setLikedMovies] = useState<Movie[]>([]);
  const [dislikedMovies, setDislikedMovies] = useState<Movie[]>([]);

  const addToLiked = (movie: Movie) => {
    // Se o usuário curtir, removemos dos "não curtidos" para não ter conflito
    if (isDisliked(movie.id)) removeFromDisliked(movie.id);
    
    // Só adiciona se ainda não estiver na lista
    if (!isLiked(movie.id)) {
      setLikedMovies((prev) => [movie, ...prev]);
    }
  };

  const addToDisliked = (movie: Movie) => {
    // Se o usuário descurtir, removemos dos "curtidos"
    if (isLiked(movie.id)) removeFromLiked(movie.id);

    if (!isDisliked(movie.id)) {
      setDislikedMovies((prev) => [movie, ...prev]);
    }
  };

  const removeFromLiked = (id: number) => {
    setLikedMovies((prev) => prev.filter((m) => m.id !== id));
  };

  const removeFromDisliked = (id: number) => {
    setDislikedMovies((prev) => prev.filter((m) => m.id !== id));
  };

  const isLiked = (id: number) => likedMovies.some((m) => m.id === id);
  const isDisliked = (id: number) => dislikedMovies.some((m) => m.id === id);

  return (
    <MoviePreferencesContext.Provider value={{ 
      likedMovies, 
      dislikedMovies, 
      addToLiked, 
      addToDisliked,
      removeFromLiked,
      removeFromDisliked,
      isLiked,
      isDisliked
    }}>
      {children}
    </MoviePreferencesContext.Provider>
  );
};


export const useMoviePreferences = () => useContext(MoviePreferencesContext);