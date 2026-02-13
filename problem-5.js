// function  analyzeText(str){
//     if(typeof str !== 'string'){
//         return 'Invalid';
//     }
//     if(str.trim() === ''){
//         return 'Invalid';
//     }
//     let words = str.split(' ');
//     let longwords = '';
//     for(let word of words ){
//         if(word.length > longwords.length){
//             longwords = word
//         }
//     }
//     let deleteSpace = str.split(' ').join('');
//     let token = deleteSpace.length;
//     return{
//         longwords,
//         token,
//     }
// }



function analyzeText(str) {
    if(typeof str !== 'string'){
        return 'Invalid';
    }
    if(str.trim() === ''){
        return 'Invalid';
    }
    let words = str.split(' ');
    let longWord = '';
    for(let word of words){
        if(word.length > longWord.length){
            longWord = word;
        }
    }
    let noSpace = str.split(' ').join('');
    let token = noSpace.length;
    return{
        longWord,
        token,
    }
}
let letter = analyzeText("Keep coding keep shining");
console.log(letter);







