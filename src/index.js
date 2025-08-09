'use strict'
/**
 * @param {number} fatherAge - Вік батька
 * @param {number} sonAge - Вік сина
 * @returns {number} - Кількість років, через які батько буде вдвічі старший за сина
 * @throws {Error} - Якщо вік сина або батька від'ємний,
 *                   або різниця між віком менше 15 років
 *
 * @description - Функція differAge визначає, через скільки років батько буде(позитивне значення) чи був (негативне значення) вдвічі старший за сина.
 */
function differAge(sonAge, fatherAge) {
  if (sonAge < 0 || fatherAge < 0 || fatherAge - sonAge < 15) {
    throw new Error(
      'Invalid input: positive ages, difference ≥ 15 years required'
    )
  } else {
    const ageDiff = fatherAge - sonAge * 2

    return ageDiff
  }
}
/**
 * @param {number} ageDiff
 * @returns {string} - Повідомлення з правильною граматикою
 *
 * @description Функція massage формує повідомлення про вік батька та сина.
 */

function massage(ageDiff) {
  // Працюємо з позитивним значенням різниці віку
  const abcYears = Math.abs(ageDiff)
  let word
  // Визначаємо правильну форму слова "рік"
  switch (true) {
    case abcYears === 1:
      word = 'рік'
      break
    case abcYears >= 2 && abcYears <= 4:
      word = 'роки'
      break
    default:
      word = 'років'
  }
  // Формуємо повідомлення  
  switch (true) {
    case ageDiff > 0:
      return `Через ${ageDiff} ${word} батько буде вдвічі старший за сина`        
    case ageDiff < 0:
      return ` ${Math.abs(ageDiff)} ${word} тому батько був вдвічі старший за сина`      
    case ageDiff === 0:
        return 'Батько наразі вдвічі старший за сина'
}}

console.log(differAge(16, 35))
console.log(massage(differAge(16, 35)))
console.log(differAge(30, 55))
console.log(massage(differAge(30, 55)))
console.log(differAge(33, 67))
console.log(massage(differAge(33, 67)))
console.log(differAge(20, 40))
console.log(massage(differAge(20, 40)))
