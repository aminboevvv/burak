// MITASK - Q

// bu functionda kiritilgan property ibjectga tegishli yoki tegishli emasligini tekshirishi kerak



function hasProperty(car, model) {
    const keys = Object.keys(car);
    return keys.includes(model)
}

console.log(hasProperty({car: "Mercedes", model: "CLS63"}, "car"));



// MITASK- P

// bu function da object qabul qilinib, shu object array sifatida qaytariilishi kerak 

// function objectToArray(obj) {
//     const result = []

//     for (const keys of Object.keys(obj)) {
//         const values = obj[keys]
//         result.push([keys, values])
//     }
//     return result;
// }

// console.log(objectToArray({a: 10, b: 20}));







// MITASK - O
// bu taskda arraydagi boshqa elementlar bn birga qatnashgan sonlarning umumiy hisobini return qilish kerak

 
// function calculateSumOfNumbers(numbers) {
//     const result = numbers.reduce((total, curValue) => {
//         if (typeof curValue === "number") {
//             return total + curValue;
//         }

//         return total;
//     }, 0);

//     return result;
// }

// console.log(calculateSumOfNumbers([10, "20", 100, {son: 10}, 66, true,35]));







// MITASK - N

// bu taskda chapdan o'qiganda ham o'ngdan o'qilganda ham bir xil so'zligini tekshirish kerak

// function palindromCheck(soz) {
//     const ongdanchapga = soz.split("").reverse().join("");

//     return soz === ongdanchapga;
// }
// console.log(palindromCheck("rotator"));