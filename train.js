// MITASK - N

// bu taskda chapdan o'qiganda ham o'ngdan o'qilganda ham bir xil so'zligini tekshirish kerak

function palindromCheck(soz) {
    const ongdanchapga = soz.split("").reverse().join("");

    return soz === ongdanchapga;
}
console.log(palindromCheck("rotator"));