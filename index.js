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

// const cardToRemove = "Карточка-3";
// const indexOfCardToRemove = cards.indexOf(cardToRemove);
// cards.splice(indexOfCardToRemove, 1);

// const cardToAdd = "Карточка-6";
// const indexOfLastCard = cards.indexOf("Карточка-5");
// cards.splice(indexOfLastCard + 1, 0, cardToAdd);

// const cardToAdd = "Карточка-6";
// const indexOfLastCard = cards.length;
// cards.splice(indexOfLastCard + 1, 0, cardToAdd);
//тут два способи

const cardToUpdate = "Карточка-4";
const indexOfCardToUpdate = cards.indexOf(cardToUpdate);
cards.splice(indexOfCardToUpdate, 1, "Карточка-4 but updated");
console.log(cards);
