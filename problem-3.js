// function finalScore(omr) {
//     let {right , wrong ,skip} = omr;
//     if(right + wrong + skip !== 100){
//         return 'Invalid'
//     }
//     let mark = (right * 1) - (wrong * 0.5);
//     return Math.round(mark);
// }
// let mark = finalScore({ right: 49, wrong: 11, skip: 40 });
// console.log(mark);

function finalScore (omr){
    let {right ,wrong, skip} = omr;
    if(right + wrong + skip !== 100){
        return 'Invalid';
    }
    let totalMark = (right * 1) - (wrong * 0.5);
    return Math.round(totalMark);
}
let mark = finalScore({ right: 30, wrong: 30, skip: 40 });
console.log(mark);

    