'use strict'


/**
 *  Функція після перевірки визначає через скільки років
 * батько буде вдвічі старший за сина.
 * @param {number} sonAge - Вік сина
 * @param {number} fatherAge - вік батька
 * 
 * 
 * правила:
 * 1. Вік не може бути від’ємним.
 * 2. Вік батька не може бути менше 15 років.
  * 
 */

function differAge(sonAge, fatherAge ) {
  if (sonAge < 0 || fatherAge < 15) {
    return "Age is only positive and father is over 15";
  }
 const years = Math.abs(fatherAge - 2 * sonAge);
  return years;
}
console.log(differAge(-1,15)); 
console.log(differAge(5, 10 ));
console.log(differAge(30,65));
console.log(differAge(0,15 ));

