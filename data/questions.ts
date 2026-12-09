import { Question } from "@/types/quiz";

export const QUESTION_TIME = 15; // her soru için süre (saniye)

export const questions: Question[] = [
  {
    id: 1,
    question: "Türkiye'nin en yüksek dağı hangisidir?",
    options: ["Erciyes Dağı", "Ağrı Dağı", "Kaçkar Dağları", "Süphan Dağı"],
    correctAnswer: 1,
    points: 100,
  },
  {
    id: 2,
    question: "Türkiye Cumhuriyeti hangi yıl kurulmuştur?",
    options: ["1919", "1920", "1923", "1938"],
    correctAnswer: 2,
    points: 100,
  },
  {
    id: 3,
    question: "Dünyanın en büyük okyanusu hangisidir?",
    options: ["Atlas Okyanusu", "Hint Okyanusu", "Pasifik Okyanusu", "Arktik Okyanusu"],
    correctAnswer: 2,
    points: 100,
  },
  {
    id: 4,
    question: "\"Sefiller\" romanının yazarı kimdir?",
    options: ["Victor Hugo", "Lev Tolstoy", "Charles Dickens", "Fyodor Dostoyevski"],
    correctAnswer: 0,
    points: 150,
  },
  {
    id: 5,
    question: "Güneş'e en yakın gezegen hangisidir?",
    options: ["Venüs", "Mars", "Merkür", "Dünya"],
    correctAnswer: 2,
    points: 100,
  },
  {
    id: 6,
    question: "İnsan vücudundaki en büyük organ hangisidir?",
    options: ["Karaciğer", "Deri", "Akciğer", "Beyin"],
    correctAnswer: 1,
    points: 150,
  },
  {
    id: 7,
    question: "Türkiye'nin en büyük gölü hangisidir?",
    options: ["Tuz Gölü", "Beyşehir Gölü", "Eğirdir Gölü", "Van Gölü"],
    correctAnswer: 3,
    points: 100,
  },
  {
    id: 8,
    question: "React Native uygulamaları hangi dille yazılır?",
    options: ["Java", "Swift", "JavaScript / TypeScript", "Kotlin"],
    correctAnswer: 2,
    points: 100,
  },
  {
    id: 9,
    question: "Su, deniz seviyesinde kaç °C'de kaynar?",
    options: ["90 °C", "100 °C", "110 °C", "120 °C"],
    correctAnswer: 1,
    points: 100,
  },
  {
    id: 10,
    question: "Mona Lisa tablosu hangi müzede sergilenmektedir?",
    options: ["Louvre Müzesi", "British Museum", "Prado Müzesi", "Uffizi Galerisi"],
    correctAnswer: 0,
    points: 150,
  },
];

// Alınabilecek en yüksek puan
export const MAX_SCORE = questions.reduce((total, q) => total + q.points, 0);
