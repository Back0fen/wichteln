// ============================================================
// SYMBOLE auf den Walzen des Spielautomaten
// Jede Zeile ist ein Symbol, mit Komma am Ende. Möglich sind:
//
//   1. Ein Emoji:
//        '🦡',
//
//   2. Ein eigenes Bild oder GIF, das du ins Repository hochgeladen hast
//      (direkt neben index.html, Name genau gleich, auch Groß/Klein):
//        'Test.jpg',
//
//   3. Ein Bild oder GIF aus dem Internet (direkter Link, der auf
//      .gif/.png/.jpg endet):
//        'https://media.tenor.com/....gif',
//
//   4. Ein Bild mit eigener Größe (in Prozent, 100 = volle Größe):
//        { bild: 'Test.jpg', groesse: 70 },
// ============================================================
const SYMBOLE = [
  { bild: 'Dachs.png', groesse: 100 },,  // Dachs
  '🦥',  // Faultier
  '🍞',  // Toast
  { bild: 'Fuesse.png', groesse: 100 },,  // Fuß
  { bild: 'Drachenlord.png', groesse: 100 },   // dein eigenes Bild
  // Polnische Flagge
  '<svg viewBox="0 0 80 50"><rect width="80" height="25" fill="#fff" stroke="#ccc"/><rect y="25" width="80" height="25" fill="#dc143c"/></svg>',
  // Fluss
  '<svg viewBox="0 0 80 60"><rect width="80" height="60" rx="6" fill="#bfe3a6"/><path d="M-5 10 C 20 0, 30 30, 50 25 S 75 45, 90 40 L 90 58 C 70 62, 55 40, 35 45 S 5 25, -5 30 Z" fill="#2f86d6"/><path d="M5 22 q8 -5 16 0 M40 36 q8 -5 16 0" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>',
  ];
