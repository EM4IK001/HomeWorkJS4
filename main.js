// A

function getUserInfo(name, birthYear, currentYear) {
  let age = currentYear - birthYear;
  return name + ", Ваш возраст " + age;
}

let name = prompt("Введите имя");
let birthYear = Number(prompt("Введите год рождения"));
let currentYear = Number(prompt("Введите текущий год"));

let result = getUserInfo(name, birthYear, currentYear);
alert(result)
console.log(result);

// B 

let count = Number(prompt("Сколько примеров решить?"));

for (let i = 1; i <= count; i++) {
  let a = Math.floor(Math.random() * 20) + 1;
  let b = Math.floor(Math.random() * 20) + 1;

  let operators = ["+", "-", "*"];
  let op = operators[Math.floor(Math.random() * 3)];

  let correctAnswer;

  if (op === "+") {
    correctAnswer = a + b;
  } else if (op === "-") {
    correctAnswer = a - b;
  } else {
    correctAnswer = a * b;
  }

  let userAnswer = Number(prompt(`Пример ${i}: ${a} ${op} ${b}`));

  if (userAnswer === correctAnswer) {
    console.log(`Пример ${i}: ВЕРНО (${a} ${op} ${b} = ${correctAnswer})`);
    alert("Верно ");
  } else {
    console.log(
      `Пример ${i}: НЕВЕРНО (${a} ${op} ${b} = ${correctAnswer}), ваш ответ: ${userAnswer}`
    );
    alert(
      "Неверно \nВаш ответ: " +
        userAnswer +
        "\nПравильный ответ: " +
        correctAnswer
    );
  }
}

