function calculatebankfee (amount){
    if (amount <=0){
        return 0;
    }
    let fee = amount * 0.02
    if (fee <2){
        return 2;
    }
    return fee;
}
console.log( calculatebankfee(100))
console.log(calculatebankfee(10))