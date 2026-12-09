import React from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFavorites } from '../context/FavoritesContext';

export default function SavedScreen({ navigation }) {
  // AsyncStorage destekli Context'ten kaydedilen Pokémon'ları alıyoruz
  const { savedPokemons, removeFavorite } = useFavorites();

  // Kaydedilen her bir Pokémon satırını çizen fonksiyon
  const renderSavedItem = ({ item }) => {
    const firstLetter = item.name ? item.name.charAt(0).toUpperCase() : '?';

    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.75}
        onPress={() => {
          // Kaydedilenler'deki bir kayda dokunulduğunda Detay ekranına yönlendirir (Canlı Görev 24)
          navigation.navigate('Detay', { name: item.name });
        }}
      >
        {/* Görsel varsa göster, yoksa baş harf avatarı göster */}
        {item.image ? (
          <Image source={{ uri: item.image }} style={styles.spriteImage} />
        ) : (
          <View style={styles.avatarFallback}>
            <Text style={styles.avatarFallbackText}>{firstLetter}</Text>
          </View>
        )}

        {/* Pokémon Adı ve Kayıt Bilgisi */}
        <View style={styles.infoContainer}>
          <Text style={styles.pokemonName} numberOfLines={1}>
            {item.name}
          </Text>
          {item.height && item.weight ? (
            <Text style={styles.metaText}>
              Boy: {item.height} dm • Kilo: {item.weight} hg
            </Text>
          ) : null}
          {item.savedAt ? (
            <Text style={styles.dateText}>Kaydedildi: {item.savedAt}</Text>
          ) : null}
        </View>

        {/* Doğrudan listeden çıkarma düğmesi */}
        <TouchableOpacity
          style={styles.removeButton}
          onPress={() => removeFavorite(item.name)}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons name="trash-outline" size={20} color="#c62828" />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Üst Bilgi Çubuğu */}
      <View style={styles.headerBanner}>
        <Ionicons name="bookmark" size={18} color="#2e7d32" />
        <Text style={styles.headerBannerText}>
          Kaydedilen Pokémon Sayısı: {savedPokemons.length}
        </Text>
      </View>

      {/* Kaydedilen Pokémon'ların FlatList ile gösterimi */}
      <FlatList
        data={savedPokemons}
        keyExtractor={(item) => item.name}
        renderItem={renderSavedItem}
        contentContainerStyle={
          savedPokemons.length === 0 ? styles.emptyListContent : styles.listContent
        }
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          // Boş Kaydedilenler görünümü (Canlı Görev 6)
          <View style={styles.emptyContainer}>
            <Ionicons name="bookmark-outline" size={64} color="#a5d6a7" />
            <Text style={styles.emptyTitle}>Henüz kayıt yok</Text>
            <Text style={styles.emptySubtitle}>
              Liste ekranından bir Pokémon seçip Detay sayfasındaki "Kaydet"
              düğmesiyle buraya ekleyebilirsiniz. Uygulama kapatılıp açıldığında
              kayıtlarınız burada kalmaya devam eder.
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
  headerBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#dcedc8',
    gap: 8,
  },
  headerBannerText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2e7d32',
  },
  listContent: {
    padding: 14,
    paddingBottom: 28,
  },
  emptyListContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 14,
    elevation: 2,
    shadowColor: '#1b5e20',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  spriteImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#e8f5e9',
    marginRight: 14,
  },
  avatarFallback: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#43a047',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  avatarFallbackText: {
    color: '#ffffff',
    fontSize: 22,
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
    marginBottom: 2,
  },
  metaText: {
    fontSize: 12,
    color: '#558b2f',
    marginBottom: 2,
  },
  dateText: {
    fontSize: 11,
    color: '#81c784',
  },
  removeButton: {
    padding: 10,
    borderRadius: 10,
    backgroundColor: '#ffebee',
    marginLeft: 8,
  },
  separator: {
    height: 10,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    marginTop: 14,
    fontSize: 20,
    fontWeight: '800',
    color: '#2e7d32',
  },
  emptySubtitle: {
    marginTop: 8,
    fontSize: 14,
    color: '#558b2f',
    textAlign: 'center',
    lineHeight: 20,
  },
});
