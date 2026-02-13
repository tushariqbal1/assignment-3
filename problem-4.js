// function gonoVote(array){
//     if(!Array.isArray(array)){
//         return 'Invalid';
//     }
//     let ha = 0;
//     let na = 0;
//     for(let list of array){
//         if(list === 'ha'){
//             ha++
//         }
//         else if(list === 'na'){
//             na++
//         }
//     }
//     if(ha > na){
//         return true;
//     }
//     else if(ha === na){
//         return 'equal';
//     }
//     else{
//         return false;
//     }
// }
// let vote = gonoVote("ha", "ha", "ha", "na");
// console.log(vote);


function gonoVote(array){
    if(!Array.isArray(array)){
        return 'Invalid';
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
   let vote = gonoVote(["ha", "ha", "ha", "na"]);
   console.log(vote);


    
   