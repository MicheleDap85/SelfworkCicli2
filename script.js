let i = 1;
let somma = 0
while (i <= 20) {
    if (i % 2 === 0) {
        console.log(i);
    } else {
        somma += i;
    }
    i++;
}

let mediaDispari = somma / 10

console.log("La media dei numeri dispari da 1 a 20 è: " + mediaDispari);