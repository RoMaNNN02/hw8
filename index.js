//1. Напиши скрипт, який об'єднує всі елементи массива в один рядок.
//  Елементів може бути довільна кількість. Нехай елементи массива в рядку будут розділені комою.
const arr = ["Привіт", "як", "тебе", "звати"];
const partsArr = arr.join(", ");
console.log(partsArr);
let result = "";
for (let i = 0; i < arr.length; i++) {
  result += arr[i];
  if (i < arr.length - 1) {
    result += ", ";
  }
}
console.log(result);
//2. Працюємо з колекцією карток в trello. Метод splice() (можна використати інші методи)
const cards = [
  "Карточка-1",
  "Карточка-2",
  "Карточка-3",
  "Карточка-4",
  "Карточка-5",
];
cards.splice(cards.indexOf("Карточка-2"), 1);
// cards.splice(cards.indexOf("Карточка-4"), 0,"Карточка-6");
// cards.splice(cards.indexOf("Карточка-1"), 1, "Кврточка-6");
console.log(cards);
