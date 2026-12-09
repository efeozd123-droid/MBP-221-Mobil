// Şık index'i sadece 0, 1, 2 veya 3 olabilir (A, B, C, D)
export type OptionIndex = 0 | 1 | 2 | 3;

export interface Question {
  id: number;
  question: string;
  options: [string, string, string, string]; // tam olarak 4 seçenek
  correctAnswer: OptionIndex; // doğru şıkkın index'i
  points: number; // soru puanı (100, 150 ...)
}

// Bir şıkkın ekranda nasıl görüneceği
export type OptionStatus = "default" | "correct" | "wrong" | "disabled";
