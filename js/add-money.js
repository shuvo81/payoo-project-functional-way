document.getElementById('add-money-btn').addEventListener('click', function(event){
    event.preventDefault();
    const amount = getInputValueById('amount');   // call function
    const pin = getInputValueById('pin-number');  // call function

    const accNumber = document.getElementById('account-number').value;

    const mainBalance = getInnerTextById('main-balance');

    const selectedBank = document.getElementById('allBank').value;

    if(amount<0){   //check negative amount
        alert('Please add only positive amount !!');
        return;
    }

    if(accNumber.length === 11){
        if(pin===1234){
            const total = mainBalance + amount;
            setInnerTextByIdandValue('main-balance',total); 
            const container = document.getElementById('transaction-container')
            // transaction history (WAY-1)
            // const p = document.createElement("p");
            // p.innerText = `Added ${amount} from this ${accNumber} account`;
            // container.appendChild(p);

            // transaction history (WAY-2)
            const div = document.createElement('div');
            div.innerHTML = `
                <h1 class="text-green-700">Added money from ${selectedBank}</h1>
                <h3 class ="font-semibold text-xl">${amount}</h3>
                <p class ="font-semibold">Account number: ${accNumber}</p>
            `
            container.appendChild(div);



        }
        
        else{
            alert('Pin is wrong!');
        }

    }
    else{
        alert('Account number wrong!')
    }


})