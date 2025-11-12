
const API_BASE = process.env.EXPO_PUBLIC_API_URL?.replace(/\/$/, "");
if (!API_BASE) {
  throw new Error("EXPO_PUBLIC_API_URL não definido");
}

function buildPosterUrl(movie: Movie) {
  // se já vier completa, use; senão monte da TMDB
  if (movie.poster_path?.startsWith("http")) return movie.poster_path;
  return `https://image.tmdb.org/t/p/w500${movie.poster_path ?? ""}`;
}

export async function updateSearchCount(query: string, movie: Movie) {
  const body = {
    searchTerm: query,
    movieId: movie.id,
    title: movie.title,
    posterUrl: buildPosterUrl(movie),
  };

  const res = await fetch(`${API_BASE}/search-analytics`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `POST /search-analytics falhou (${res.status})`);
  }
  return true;
}

export type TrendingMovie = {
  movie_id: number;
  title: string;
  poster_url: string;
  count: number;
};

export async function getTrendingMovies(): Promise<TrendingMovie[] | undefined> {
  const res = await fetch(`${API_BASE}/search-analytics/trending`);
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error("Erro no trending:", text || res.status);
    return undefined;
  }
  const data = (await res.json()) as TrendingMovie[];
  return data;
}
