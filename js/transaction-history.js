// Transction history
document.getElementById('transaction-box').addEventListener('click', function () {
    handleToggle('transaction-history', 'block');
    handleToggle('addmoney', 'none');
    handleToggle('cashout', 'none');
})