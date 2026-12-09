# Mini Quiz — React Native

Veritabanı veya backend kullanmadan; yalnızca `useState`, `useEffect` ve yerel bir TypeScript veri seti (`data/questions.ts`) ile çalışan mini quiz uygulaması.

## Çalıştırma

```bash
npm install
npx expo start
```

Telefondaki **Expo Go** uygulamasıyla terminaldeki QR kodu okut. Tarayıcıda denemek için terminalde `w` tuşuna bas.

## Klasör yapısı

```
app/
  _layout.tsx          ThemeProvider + Stack
  (tabs)/
    _layout.tsx        Alt sekmeler (Quiz, Ayarlar, Hakkında)
    index.tsx          Quiz ekranı (tüm quiz state'i burada)
    settings.tsx       Karanlık mod + quiz bilgileri
    about.tsx          Hakkında
components/            QuizHeader, ProgressBar, QuestionCard, OptionButton, PrimaryButton, ResultScreen
data/questions.ts      10 soru + süre ve maksimum puan sabitleri
hooks/useTheme.tsx     Tema context'i (karanlık / açık)
styles/                createHomeStyles, createSettingsStyles, createAboutStyles
types/quiz.ts          Question arayüzü ve yardımcı tipler
```
