
function checkNumber() {
    let num = prompt("Введите число:");

    let numberValue = Number(num);

    if (isNaN(numberValue) || num.trim() === "") {
        alert("введите только числа");
    } else {
        if (numberValue % 2 === 0) {
            alert("четное");
        } else {
            alert("нечетное");
        }
    }
}


checkNumber();
