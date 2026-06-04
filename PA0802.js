function withdrawal (balance,amount){
    if (balance <=0){
        return "invalid amount";
    }
    if (balance > amount){
        return "insuffcient funds";
    }
    if ( amount > balance){
        amount = amount - balance;
         return "withdrawal successful:" +balance + new amount + balance 
    }
    return "withdrawal successful"+ balance;

}
withdrawal (3500,1200)
balance = 400
amount =1000

console.log(withdrawl(balance,amount))