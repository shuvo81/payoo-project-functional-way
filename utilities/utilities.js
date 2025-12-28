// For Value
function getInputValueById(id){
    const value1 = document.getElementById(id).value;
    const convertedValue1 = parseFloat(value1);
    return convertedValue1;
}

// For top Text
function getInnerTextById(id){
    const value2 = document.getElementById(id).innerText;
    const convertedValue2 = parseFloat(value2);
    return convertedValue2;
}

//For set text
function setInnerTextByIdandValue(id, value){
    document.getElementById(id).innerText = value;
}

// For toggling transaction history
function handleToggle(id, status){
    document.getElementById(id).style.display = status;
}