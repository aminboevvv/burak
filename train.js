// MITASK - O
// bu taskda arraydagi boshqa elementlar bn birga qatnashgan sonlarning umumiy hisobini return qilish kerak

 
function calculateSumOfNumbers(numbers) {
    const result = numbers.reduce((total, curValue) => {
        if (typeof curValue === "number") {
            return total + curValue;
        }

        return total;
    }, 0);

    return result;
}

console.log(calculateSumOfNumbers([10, "20", 100, {son: 10}, 66, true,35]));







// MITASK - N

// bu taskda chapdan o'qiganda ham o'ngdan o'qilganda ham bir xil so'zligini tekshirish kerak

// function palindromCheck(soz) {
//     const ongdanchapga = soz.split("").reverse().join("");

//     return soz === ongdanchapga;
// }
// console.log(palindromCheck("rotator"));