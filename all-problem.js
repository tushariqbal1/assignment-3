//Problem-01: New Price for Eid Sale
function newPrice(currentPrice, discount) {
    // Your code here
    if(typeof currentPrice !== 'number' || typeof discount !== 'number'){
        return 'Invalid'
    }
    if(discount < 0 || discount > 100){
        return 'Invalid'
    }

    let discountPrice = (currentPrice - (currentPrice * discount) / 100).toFixed(3);
    return discountPrice;
}




//Problem-02: OTP Validation for Zapshift
function validOtp(otp) {
    // Your code here
    if(typeof otp !== 'string'){
        return 'Invalid';
    }
    if(otp.length === 8 && otp.startsWith("ph-")){
        return true;
    }
    else{
        return false;
    }
}





//Problem-03: BCS Final Score Calculator
function finalScore(omr) {
    //write your code here
    let { right, wrong, skip } = omr;

    if (right + wrong + skip !== 100) {
        return 'Invalid';
    }
    let total = (right * 1) - (wrong * 0.5);
    return Math.round(total);
}





//Problem-04: Upcoming Gono Vote
function gonoVote(array) {
    //write your code here
    if (!Array.isArray(array)) {
        return 'Invalid'
    }
    let ha = 0;
    let na = 0;
    for(let list of array){
        if(list === 'ha'){
            ha++
        }
        else if(list === 'na'){
            na++
        }
    }
    if(ha > na){
        return true;
    }
    else if(ha === na){
        return 'equal';
    }
    else{
        return false;
    }
}





//Problem-05: Text Analyzer for an AI Company
function analyzeText(str) {
    // Your code here
    if(typeof str !== 'string'){
        return 'Invalid';
    }
    if(str.trim() === ''){
        return 'Invalid';
    }
    let words = str.split(' ');
    let longwords = '';
    for(let word of words){
        if(word.length > longwords.length){
            longwords = word;
        }
    }
    let deleteSpace = str.split(' ').join('');
    let token = deleteSpace.length;
    return{
        longwords,
        token,
    } 
}

