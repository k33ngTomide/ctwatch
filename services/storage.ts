import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@ctwatch_list';

export const getWatchlist = async () => {
  const data = await AsyncStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
};

export const saveToWatchlist = async (movie: any) => {
  const list = await getWatchlist();
  const exists = list.find((m: any) => m.imdbID === movie.imdbID);
  if (!exists) {
    const updated = [...list, movie];
    await AsyncStorage.setItem(KEY, JSON.stringify(updated));
    return updated;
  }
  return list;
};

export const removeFromWatchlist = async (id: string) => {
    const list = await getWatchlist();
    const updated = list.filter((m: any) => m.imdbID !== id);
    await AsyncStorage.setItem(KEY, JSON.stringify(updated));
    return updated;
};