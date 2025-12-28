document.getElementById('cashout-btn').addEventListener('click',function(event){
    event.preventDefault();

    const accNumber = document.getElementById('account-number').value;

    const amount = getInputValueById('cashout-amount');  //call function

    const pin = getInputValueById('cashout-pin');  //call function

    const mainBalance = getInnerTextById('main-balance');  //call function

    if(amount>mainBalance){ 
        alert('You have not enough amount !!');
        return;
    }

    if(accNumber.length === 11){
        if(pin === 1234){
            const subtract = mainBalance - amount;
            setInnerTextByIdandValue('main-balance',subtract); 
            // transaction history
            const container = document.getElementById('transaction-container')
            const p = document.createElement("p");
            p.innerText = `Cashout ${amount} from this ${accNumber} account`;

            container.appendChild(p);
        }
        else{
            alert('Pin is wrong')
        }

    }
    else{
        alert('Account number incorrect!');
    }
})