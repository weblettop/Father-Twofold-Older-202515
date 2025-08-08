'use strict'

/**
 *  Функція після перевірки визначає через скільки років
 * батько буде вдвічі старший за сина.
 * @param {number} sonAge - Вік сина
 * @param {number} fatherAge - вік батька
 * @returns {number} - кількість років, через які батько буде вдвічі старший за сина
 *
 *
 * правила:
 * 1. Вік не може бути від’ємним.
 * 2. Вікова різниця від 15 років.
 *
 */

function differAge(sonAge, fatherAge) {
  const years = fatherAge - sonAge
  switch (sonAge < 0 || years < 15) {
    case true:
      return 'Error: only pisitive ages with a difference of more than 15 years'
    case false:
      if (fatherAge < 2 * sonAge) {
        return `This happened ${2 * sonAge - fatherAge} years ago, when the father was ${fatherAge-(2 * sonAge - fatherAge)} and the son was ${sonAge-(2 * sonAge - fatherAge)}.`; 
      } 
    default:
      return `Father will be twice as old as son in ${years} years`
  }
}
console.log(differAge(-1, 15))
console.log(differAge(16, 30))
console.log(differAge(30, 55))
console.log(differAge(33, 67))

