import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFavorites } from '../context/FavoritesContext';
import {
  STAT_LABELS,
  getPokemonDetailUrl,
  calculateStatBarWidth,
} from '../utils/pokemonHelpers';

export default function DetailScreen({ route, navigation }) {
  // 1. Liste veya Kaydedilenler ekranından route.params ile gelen Pokémon adını alıyoruz
  const { name } = route.params;

  // 2. Detay API'sinden dönen tüm veriyi tutacak state'ler
  const [pokemonData, setPokemonData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 3. Kaydet / Kaydedilenlerden çıkar işlemleri için Context'i kullanıyoruz
  const { isFavorite, toggleFavorite } = useFavorites();
  const isSaved = isFavorite(name);

  // Üst başlığı seçilen Pokémon'un adı yap (Canlı Görev 23)
  useEffect(() => {
    if (name) {
      navigation.setOptions({
        title: name.toUpperCase(),
      });
    }
  }, [name, navigation]);

  // Ekran açıldığında ikinci API isteğini (pokemon/{name}) başlat
  useEffect(() => {
    fetchPokemonDetail();
  }, [name]);

  // Aşama 2: Seçilen Pokémon'un görsel, boy, kilo ve stats verilerini çeken fonksiyon
  const fetchPokemonDetail = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(getPokemonDetailUrl(name));
      if (!response.ok) {
        throw new Error('Pokémon detayları alınamadı.');
      }

      const data = await response.json();
      setPokemonData(data);
    } catch (err) {
      setError('Bağlantı yok veya Pokémon detayı yüklenemedi.');
    } finally {
      setLoading(false);
    }
  };

  // Yükleniyor ekranı
  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#2e7d32" />
        <Text style={styles.loadingText}>Yükleniyor...</Text>
      </View>
    );
  }

  // Hata ekranı
  if (error || !pokemonData) {
    return (
      <View style={styles.centerContainer}>
        <Ionicons name="alert-circle-outline" size={56} color="#c62828" />
        <Text style={styles.errorText}>{error || 'Veri bulunamadı.'}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchPokemonDetail}>
          <Ionicons name="refresh" size={18} color="#ffffff" />
          <Text style={styles.retryButtonText}>Tekrar dene</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Görsel adresi (sprites.front_default)
  const spriteUrl = pokemonData.sprites?.front_default;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Üst Kart: Görsel (sprites.front_default) ve Pokémon Adı */}
      <View style={styles.headerCard}>
        <View style={styles.imageWrapper}>
          {spriteUrl ? (
            <Image
              source={{ uri: spriteUrl }}
              style={styles.pokemonImage}
              resizeMode="contain"
            />
          ) : (
            // Görsel null gelirse şık bir yer tutucu (placeholder) gösterilir
            <View style={styles.placeholderBox}>
              <Ionicons name="leaf" size={64} color="#81c784" />
              <Text style={styles.placeholderText}>Görsel Yok</Text>
            </View>
          )}
        </View>

        <Text style={styles.pokemonTitle}>{pokemonData.name}</Text>

        {/* Tür Etiketleri */}
        <View style={styles.typesRow}>
          {pokemonData.types?.map((t) => (
            <View key={t.type.name} style={styles.typeChip}>
              <Text style={styles.typeChipText}>{t.type.name.toUpperCase()}</Text>
            </View>
          ))}
        </View>

        {/* Kaydet / Kaydedilenlerden Çıkar Düğmesi (Zorunlu) */}
        <TouchableOpacity
          style={[
            styles.saveButton,
            isSaved ? styles.saveButtonActive : styles.saveButtonInactive,
          ]}
          activeOpacity={0.8}
          onPress={() =>
            toggleFavorite({
              name: pokemonData.name,
              image: spriteUrl,
              height: pokemonData.height,
              weight: pokemonData.weight,
            })
          }
        >
          <Ionicons
            name={isSaved ? 'bookmark' : 'bookmark-outline'}
            size={20}
            color="#ffffff"
          />
          <Text style={styles.saveButtonText}>
            {isSaved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Fiziksel Özellikler: Boy (height) ve Kilo (weight) - İki sütunlu satırlar */}
      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Temel Bilgiler</Text>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Boy (height)</Text>
          <Text style={styles.infoValue}>
            {pokemonData.height} dm ({(pokemonData.height / 10).toFixed(1)} m)
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Kilo (weight)</Text>
          <Text style={styles.infoValue}>
            {pokemonData.weight} hg ({(pokemonData.weight / 10).toFixed(1)} kg)
          </Text>
        </View>

        <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
          <Text style={styles.infoLabel}>Baz Tecrübe</Text>
          <Text style={styles.infoValue}>{pokemonData.base_experience ?? '-'} XP</Text>
        </View>
      </View>

      {/* Konuya Özel Beklenti (ZORUNLU): Yatay İstatistik Çubukları (stats[i].base_stat) */}
      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>İstatistikler (Base Stats)</Text>
        <Text style={styles.sectionSubtitle}>
          Değer genişliğe bağlı yatay çubukla gösterilir (en çok 150)
        </Text>

        {pokemonData.stats?.map((statItem) => {
          const statName = statItem.stat.name;
          const baseStat = statItem.base_stat;

          // Ödev Şartnamesi Kuralı:
          // "Detayda her istatistiği (stats[i].base_stat) genişliği değere bağlı yatay bir
          // çubukla gösterin (ör. değer 80 → %80 genişlik, en çok 150)."
          const barWidthPercent = calculateStatBarWidth(baseStat);

          // Değere göre çubuk rengi
          const barColor =
            baseStat >= 80 ? '#2e7d32' : baseStat >= 50 ? '#66bb6a' : '#ffa726';

          return (
            <View key={statName} style={styles.statRow}>
              <View style={styles.statHeader}>
                <Text style={styles.statLabel}>
                  {STAT_LABELS[statName] || statName.toUpperCase()}
                </Text>
                <Text style={styles.statNumber}>{baseStat} / 150</Text>
              </View>

              {/* Yatay İlerleme Çubuğu (Progress Bar) */}
              <View style={styles.statBarBackground}>
                <View
                  style={[
                    styles.statBarFill,
                    {
                      width: barWidthPercent,
                      backgroundColor: barColor,
                    },
                  ]}
                />
              </View>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef7f0',
  },
  content: {
    padding: 16,
    paddingBottom: 36,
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
  headerCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 20,
    alignItems: 'center',
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#1b5e20',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  imageWrapper: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#e8f5e9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#c8e6c9',
  },
  pokemonImage: {
    width: 130,
    height: 130,
  },
  placeholderBox: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    marginTop: 4,
    fontSize: 12,
    color: '#4caf50',
    fontWeight: '600',
  },
  pokemonTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1b5e20',
    textTransform: 'capitalize',
    marginBottom: 8,
  },
  typesRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 18,
  },
  typeChip: {
    backgroundColor: '#e8f5e9',
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#81c784',
  },
  typeChipText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2e7d32',
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  saveButtonInactive: {
    backgroundColor: '#2e7d32',
  },
  saveButtonActive: {
    backgroundColor: '#c62828',
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  sectionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#1b5e20',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1b5e20',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#689f38',
    marginBottom: 14,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f8e9',
  },
  infoLabel: {
    fontSize: 15,
    color: '#558b2f',
    fontWeight: '600',
  },
  infoValue: {
    fontSize: 15,
    color: '#1b5e20',
    fontWeight: '700',
  },
  statRow: {
    marginBottom: 14,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  statLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#33691e',
  },
  statNumber: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1b5e20',
  },
  statBarBackground: {
    width: '100%',
    height: 12,
    backgroundColor: '#e8f5e9',
    borderRadius: 6,
    overflow: 'hidden',
  },
  statBarFill: {
    height: '100%',
    borderRadius: 6,
  },
});
