function deposit ( balance,amount){
    if (amount <=0){
         return "invalid deposit amount"
    }
    let newbalance = balance + amount;
    return "deposit sucessful" + newbalance;
   
}
let currentbalance = 3500
let depositamount = 1200
console.log(deposit(currentbalance,depositamount))