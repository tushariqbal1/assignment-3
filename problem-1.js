
// function newPrice(currentPrice, discount) {
//     if (typeof currentPrice !== 'number' || typeof discount !== 'number') {
//         return 'Invalid';
//     }
//     if (discount < 0 || discount > 100) {
//         return 'Invalid';
//     }
//     let discountPrice = (currentPrice - (currentPrice * discount) / 100).toFixed(3);
//     console.log(discountPrice);
// }
// let price = newPrice(3000, 25);
// console.log(price);



function newPrice(currentPrice, discount){
    if(typeof currentPrice !== 'number' || typeof discount !== 'number' || discount < 0 || discount > 100){
        return 'Invalid'
    }
    let discountPrice = (currentPrice -(currentPrice * discount) / 100).toFixed(3);
    return discountPrice;
}
let price = newPrice("1000", 10);
console.log(price);




