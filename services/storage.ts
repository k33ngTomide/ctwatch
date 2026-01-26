import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@ctwatch_list';
const BOOK_KEY = '@ctbook_readlist';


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

export const getReadlist = async () => {
  const data = await AsyncStorage.getItem(BOOK_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveToReadlist = async (book: any) => {
  const list = await getReadlist();
  const exists = list.find((b: any) => b.title === book.title);
  if (!exists) {
    const updated = [...list, book];
    await AsyncStorage.setItem(BOOK_KEY, JSON.stringify(updated));
    return updated;
  }
  return list;
};

export const removeFromReadlist = async (title: string) => {
    const list = await getReadlist();
    const updated = list.filter((b: any) => b.title !== title);
    await AsyncStorage.setItem(BOOK_KEY, JSON.stringify(updated));
    return updated;
};