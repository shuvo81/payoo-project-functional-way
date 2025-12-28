document.getElementById('cashout').style.display = 'none';
document.getElementById('transaction-history').style.display = 'none';

// Add money
document.getElementById('add-money-box').addEventListener('click', function () {
    handleToggle('addmoney', 'block');
    handleToggle('cashout', 'none');
    handleToggle('transaction-history', 'none');
})

// cash out
document.getElementById('cashout-box').addEventListener('click', function () {
    handleToggle('cashout', 'block');
    handleToggle('addmoney', 'none');
    handleToggle('transaction-history', 'none');
})



