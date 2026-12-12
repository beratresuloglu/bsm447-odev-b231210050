# BSM447 Mobil Uygulama Geliştirme Dönem Ödevi - Grass Pokédex

Bu proje, Sakarya Üniversitesi Bilgisayar ve Bilişim Bilimleri Fakültesi **BSM447 Mobil Uygulama Geliştirme** dersi 2026–2027 Güz Dönemi Ödevi kapsamında **React Native (Expo)** kullanılarak geliştirilmiştir.

---

## 1. Öğrenci Bilgileri
* **Öğrenci Numarası:** `B231210050`
* **Ad Soyad:** *(Adınızı ve Soyadınızı Buraya Yazınız)*
* **GitHub Depo Adı:** `bsm447-odev-b231210050`
* **Kontrol Günü:** 24 Aralık 2026 (Numaranın son hanesi çift olduğu için)

---

## 2. Atanan Konu ve Varyant
* **Konu:** `K19 · Pokédex · PokeAPI`
* **Varyant:** `c) Çimen (Grass)`
* **Aşama 1 (Liste Endpoint):** `https://pokeapi.co/api/v2/type/grass`
  * Listede gösterilen alan: `pokemon[i].pokemon.name`
  * Benzersiz anahtar (`keyExtractor`): `name` (`item.pokemon.name`)
* **Aşama 2 (Detay Endpoint):** `https://pokeapi.co/api/v2/pokemon/{name}`
  * Detayda gösterilen alanlar: `sprites.front_default` (Görsel), `height` (Boy), `weight` (Kilo), `stats` (İstatistikler)
* **Konuya Özel Beklenti:** Detay ekranında her bir istatistik (`stats[i].base_stat`), genişliği değere bağlı yatay bir ilerleme çubuğu (progress bar, ör. değer 80 → %80 genişlik, en çok 150) ile görselleştirilmiştir.

---

## 3. Atanan Ek Kural
* **Ek Kural:** `10 · Sekme rozeti (Tab Badge)`
* **Açıklama:** Alt sekmedeki (`Bottom Tab Navigator`) **Kaydedilenler** sekmesinde kayıtlı Pokémon sayısını gösteren dinamik bir rozet (`tabBarBadge`) yer alır. Detay veya Kaydedilenler ekranında bir Pokémon kaydedildiğinde ya da kayıttan çıkarıldığında `FavoritesContext` üzerinden rozet sayısı anında güncellenir.

---

## 4. Kalıcı Veri Yöntemi
* **Kullanılan Kütüphane:** `@react-native-async-storage/async-storage` (`AsyncStorage`)
* **Mimari:** `src/context/FavoritesContext.js` içerisinde tanımlanan `FavoritesProvider` bileşeni, kaydedilen Pokémon listesini `@grass_pokedex_saved_b231210050` anahtarıyla cihaz hafızasında saklar. Uygulama tamamen kapatılıp yeniden açıldığında kaydedilen Pokémon'lar silinmez ve **Kaydedilenler** ekranı ile **Sekme Rozeti** kaldığı yerden yüklenir.

---

## 5. Ekran Görüntüleri

| 1. Liste Ekranı (`ListScreen`) | 2. Detay Ekranı (`DetailScreen`) | 3. Kaydedilenler Ekranı (`SavedScreen`) |
| :---: | :---: | :---: |
| ![Liste Ekranı](./screenshots/1_liste_ekrani.png) | ![Detay Ekranı](./screenshots/2_detay_ekrani.png) | ![Kaydedilenler Ekranı](./screenshots/3_kaydedilenler_ekrani.png) |

> *Not: Uygulamayı çalıştırdıktan sonra aldığınız 3 ekran görüntüsünü `screenshots/` klasörüne ekleyebilirsiniz.*

---

## 6. Bağlantılar (APK ve Ekran Kaydı)
* **İndirilebilir APK Bağlantısı (EAS Build):** `[APK İndirme Bağlantısını Buraya Ekleyiniz]`
* **Ekran Kaydı Videosu (En fazla 1 dk):** `[Video Bağlantısını Buraya Ekleyiniz]`

---

## 7. Kurulum ve Çalıştırma

```bash
# Bağımlılıkları yükleyin
npm install

# Expo geliştirme sunucusunu başlatın
npx expo start

# Yapılandırma ve paket uyumluluğunu doğrulayın
npx expo-doctor
```

### APK Üretimi (EAS Build)
```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview
```
