// ============================================================================
// BSM447 - Öğrenci No: B231210050
// Konu: K19 Pokédex (PokeAPI) - Varyant: c. Çimen (Grass)
// Sabitler ve Yardımcı Fonksiyonlar
// ============================================================================

// Aşama 1: Çimen (Grass) türü Pokémon listesi API adresi
// Not: Kontrol gününde (Canlı Görev 19) hoca türü değiştirmemizi isterse
// aşağıdaki 'grass' ifadesini 'fire', 'water' veya 'electric' yapmamız yeterlidir.
export const GRASS_TYPE_API_URL = 'https://pokeapi.co/api/v2/type/grass';

// Aşama 2: Seçilen Pokémon'un detay API adresini üreten yardımcı fonksiyon
export const getPokemonDetailUrl = (name) =>
  `https://pokeapi.co/api/v2/pokemon/${name}`;

// İstatistik adlarını Türkçe ve anlaşılır etiketlere çeviren sözlük
export const STAT_LABELS = {
  hp: 'HP (Can)',
  attack: 'Attack (Saldırı)',
  defense: 'Defense (Savunma)',
  'special-attack': 'Sp. Atk (Özel Saldırı)',
  'special-defense': 'Sp. Def (Özel Savunma)',
  speed: 'Speed (Hız)',
};

// Pokémon URL'sinden numarasını (ID) ayıklayan yardımcı fonksiyon
// Örn: "https://pokeapi.co/api/v2/pokemon/1/" -> "1"
export const extractPokemonId = (url) => {
  if (!url) return '';
  const parts = url.split('/').filter(Boolean);
  return parts[parts.length - 1] || '';
};

// İstatistik çubuğu genişliğini hesaplayan fonksiyon (Ödev Kuralı: değer 80 -> %80, en çok 150)
export const calculateStatBarWidth = (baseStat) => {
  const cappedStat = Math.min(baseStat, 150);
  return `${Math.min(cappedStat, 100)}%`;
};
