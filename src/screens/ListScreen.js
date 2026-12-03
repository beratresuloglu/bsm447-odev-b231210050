import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFavorites } from '../context/FavoritesContext';
import { GRASS_TYPE_API_URL, extractPokemonId } from '../utils/pokemonHelpers';

// ============================================================================
// BSM447 - Öğrenci No: B231210050
// Konu: K19 Pokédex (PokeAPI) - Varyant: c. Çimen (Grass)
// ============================================================================
const API_URL = GRASS_TYPE_API_URL;

export default function ListScreen({ navigation }) {
  // API'den çekilen çimen türü Pokémon listesi
  const [pokemons, setPokemons] = useState([]);
  // Arama kutusu metni
  const [searchText, setSearchText] = useState('');
  // Yükleniyor ve hata durumları (Canlı Görev 20 ve 21 için varsayılan eklendi)
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Kaydedilen Pokémon'ları kontrol etmek için Context'i kullanıyoruz
  const { isFavorite } = useFavorites();

  // Ekran ilk açıldığında API'den veriyi çek
  useEffect(() => {
    fetchGrassPokemons();
  }, []);

  // Aşama 1: PokeAPI'den Çimen (Grass) türü Pokémon listesini çeken fonksiyon
  const fetchGrassPokemons = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('Veri çekilirken sunucu hatası oluştu.');
      }

      const data = await response.json();
      // PokeAPI type endpoint'i { pokemon: [ { pokemon: { name, url }, slot } ] } döndürür
      if (data && Array.isArray(data.pokemon)) {
        setPokemons(data.pokemon);
      } else {
        setPokemons([]);
      }
    } catch (err) {
      setError('Bağlantı yok veya veri alınamadı. Lütfen internetinizi kontrol edin.');
    } finally {
      setLoading(false);
    }
  };

  // Büyük/küçük harfe duyarsız (case-insensitive) arama filtrelemesi
  const filteredPokemons = pokemons.filter((item) =>
    item.pokemon.name.toLowerCase().includes(searchText.trim().toLowerCase())
  );

  // Yükleniyor durumu gösterimi
  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#2e7d32" />
        <Text style={styles.loadingText}>Yükleniyor...</Text>
      </View>
    );
  }

  // Hata durumu ve "Tekrar dene" düğmesi
  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Ionicons name="cloud-offline-outline" size={56} color="#c62828" />
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchGrassPokemons}>
          <Ionicons name="refresh" size={18} color="#ffffff" />
          <Text style={styles.retryButtonText}>Tekrar dene</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // FlatList içerisindeki her bir Pokémon satırını çizen fonksiyon
  const renderPokemonItem = ({ item, index }) => {
    const pokemonName = item.pokemon.name;
    const pokemonId = extractPokemonId(item.pokemon.url);
    const saved = isFavorite(pokemonName);
    const firstLetter = pokemonName.charAt(0).toUpperCase();

    return (
      <TouchableOpacity
        style={[
          styles.card,
          // Zebra satır alternatifi için hazır yapı (Canlı Görev 1)
          { backgroundColor: index % 2 === 0 ? '#ffffff' : '#f4fbf5' },
        ]}
        activeOpacity={0.75}
        onPress={() => {
          // Detay ekranına route.params ile Pokémon'un adını (name) gönderiyoruz (Global değişken YOK)
          navigation.navigate('Detay', { name: pokemonName });
        }}
      >
        {/* Sol taraf: Yuvarlak baş harf avatarı */}
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>{firstLetter}</Text>
        </View>

        {/* Orta kısım: Pokémon adı ve alt bilgi */}
        <View style={styles.infoContainer}>
          <Text style={styles.pokemonName} numberOfLines={1} ellipsizeMode="tail">
            {pokemonName}
          </Text>
          <Text style={styles.pokemonSubtext}>
            #{pokemonId} • Çimen Türü (Slot {item.slot})
          </Text>
        </View>

        {/* Sağ taraf: Kayıtlıysa rozet ikonu ve sağ ok */}
        <View style={styles.rightContainer}>
          {saved && (
            <View style={styles.savedBadge}>
              <Ionicons name="bookmark" size={14} color="#2e7d32" />
            </View>
          )}
          <Ionicons name="chevron-forward" size={20} color="#66bb6a" />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Üst Arama Kutusu (TextInput) */}
      <View style={styles.searchWrapper}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#558b2f" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Çimen Pokémon'u ara (örn. bulbasaur)..."
            placeholderTextColor="#88a086"
            value={searchText}
            onChangeText={(text) => setSearchText(text)}
            autoCapitalize="none"
            autoCorrect={false}
          />
          {/* Arama metni doluysa temizleme (✕) düğmesi */}
          {searchText.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearchText('')}
              style={styles.clearButton}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons name="close-circle" size={20} color="#78909c" />
            </TouchableOpacity>
          )}
        </View>

        {/* Toplam kayıt sayısı bilgisi */}
        <View style={styles.countRow}>
          <Text style={styles.countText}>
            Toplam {filteredPokemons.length} kayıt listeleniyor
          </Text>
          <Text style={styles.variantBadge}>Varyant: c. Çimen</Text>
        </View>
      </View>

      {/* Pokémon Listesi (FlatList zorunluluğu ve keyExtractor olarak name alanı) */}
      <FlatList
        data={filteredPokemons}
        keyExtractor={(item) => item.pokemon.name}
        renderItem={renderPokemonItem}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="leaf-outline" size={48} color="#a5d6a7" />
            <Text style={styles.emptyTitle}>Sonuç bulunamadı</Text>
            <Text style={styles.emptySubtitle}>
              "{searchText}" aramasıyla eşleşen bir Çimen Pokémon'u yok.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef7f0',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#eef7f0',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#2e7d32',
    fontWeight: '600',
  },
  errorText: {
    marginTop: 12,
    marginBottom: 20,
    fontSize: 15,
    color: '#c62828',
    textAlign: 'center',
    lineHeight: 22,
  },
  retryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2e7d32',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    gap: 8,
  },
  retryButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
  searchWrapper: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#dcedc8',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f8e9',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 46,
    borderWidth: 1,
    borderColor: '#c5e1a5',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#1b5e20',
  },
  clearButton: {
    marginLeft: 6,
  },
  countRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  countText: {
    fontSize: 12,
    color: '#558b2f',
    fontWeight: '600',
  },
  variantBadge: {
    fontSize: 11,
    color: '#2e7d32',
    backgroundColor: '#e8f5e9',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    fontWeight: '700',
  },
  listContent: {
    padding: 14,
    paddingBottom: 28,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    backgroundColor: '#ffffff',
    elevation: 2,
    shadowColor: '#1b5e20',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  avatarContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#43a047',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '800',
  },
  infoContainer: {
    flex: 1,
  },
  pokemonName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1b5e20',
    textTransform: 'capitalize',
    marginBottom: 3,
  },
  pokemonSubtext: {
    fontSize: 12,
    color: '#689f38',
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  savedBadge: {
    backgroundColor: '#e8f5e9',
    padding: 6,
    borderRadius: 12,
  },
  separator: {
    height: 10,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    marginTop: 12,
    fontSize: 18,
    fontWeight: '700',
    color: '#2e7d32',
  },
  emptySubtitle: {
    marginTop: 6,
    fontSize: 14,
    color: '#689f38',
    textAlign: 'center',
    paddingHorizontal: 24,
  },
});
