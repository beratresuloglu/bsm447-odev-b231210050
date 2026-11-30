import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// AsyncStorage üzerinde kaydedilen Pokémon'ların tutulacağı anahtar (key)
const STORAGE_KEY = '@grass_pokedex_saved_b231210050';

// Context nesnesini oluşturuyoruz
const FavoritesContext = createContext();

/**
 * FavoritesProvider:
 * Uygulama genelinde kaydedilen Pokémon'ları yönetir ve AsyncStorage ile
 * kalıcı hale getirir (uygulama kapatılıp açıldığında silinmez).
 * Ayrıca Ek Kural 10 (Sekme Rozeti) kapsamında alt sekmedeki rozet sayısının
 * anında (reaktif olarak) güncellenmesini sağlar.
 */
export const FavoritesProvider = ({ children }) => {
  const [savedPokemons, setSavedPokemons] = useState([]);
  const [loadingStorage, setLoadingStorage] = useState(true);

  // Uygulama ilk açıldığında AsyncStorage'dan kaydedilen verileri yükle
  useEffect(() => {
    loadSavedPokemons();
  }, []);

  // Kalıcı hafızadan (AsyncStorage) kayıtları okuma fonksiyonu
  const loadSavedPokemons = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      if (jsonValue !== null) {
        setSavedPokemons(JSON.parse(jsonValue));
      }
    } catch (error) {
      console.error('Kaydedilen Pokémon verileri okunurken hata oluştu:', error);
    } finally {
      setLoadingStorage(false);
    }
  };

  // Güncel listeyi hem State'e hem de AsyncStorage'a kaydetme yardımcı fonksiyonu
  const saveToStorage = async (newList) => {
    try {
      setSavedPokemons(newList);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
    } catch (error) {
      console.error('Pokémon kaydedilirken hata oluştu:', error);
    }
  };

  // Bir Pokémon'un kaydedilmiş olup olmadığını kontrol eder (name alanına göre)
  const isFavorite = (pokemonName) => {
    return savedPokemons.some((item) => item.name === pokemonName);
  };

  // Pokémon kaydetme veya kayıtlıysa çıkarma fonksiyonu (Toggle)
  const toggleFavorite = async (pokemonItem) => {
    const exists = isFavorite(pokemonItem.name);

    if (exists) {
      // Zaten kayıtlıysa listeden çıkar
      const filteredList = savedPokemons.filter(
        (item) => item.name !== pokemonItem.name
      );
      await saveToStorage(filteredList);
    } else {
      // Kayıtlı değilse yeni kaydı en üste ekle (Canlı görev 28 ve 30 ile uyumlu)
      const newEntry = {
        name: pokemonItem.name,
        image: pokemonItem.image || null,
        height: pokemonItem.height || null,
        weight: pokemonItem.weight || null,
        savedAt: new Date().toLocaleString('tr-TR'),
      };
      const updatedList = [newEntry, ...savedPokemons];
      await saveToStorage(updatedList);
    }
  };

  // Doğrudan isme göre kayıttan çıkarma fonksiyonu
  const removeFavorite = async (pokemonName) => {
    const filteredList = savedPokemons.filter((item) => item.name !== pokemonName);
    await saveToStorage(filteredList);
  };

  // Tüm kayıtları temizleme fonksiyonu (Canlı görev 27: "Tümünü sil" için hazır)
  const clearAllFavorites = async () => {
    await saveToStorage([]);
  };

  return (
    <FavoritesContext.Provider
      value={{
        savedPokemons,
        loadingStorage,
        isFavorite,
        toggleFavorite,
        removeFavorite,
        clearAllFavorites,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

// Context'i ekranlarda kolayca kullanmak için özel hook
export const useFavorites = () => useContext(FavoritesContext);
