// console.log('login file added');


// step-1: button er ID k dorchi getElementById diye
document.getElementById('login-btn')
    .addEventListener('click', function (eventt) {
        // console.log('Login button clicked'); //ckecked
        // console.log(event); //ckecked

        event.preventDefault();

        const accountNumber = document.getElementById('account-number').value;
        // console.log(accountNumber);   //checked

        const pinNumber = document.getElementById('pin-number').value;
        // console.log(pinNumber);  //checked

        if (accountNumber.length === 11) {
            if (pinNumber === "1234") {
                // console.log("Successfully Login")
                window.location.href = './main.html';
            }
            else {
                alert('Enter wrong pin !');
            }
        }
        else {
            alert('Enter valid account number!');
        }



    })