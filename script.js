// ==========================================
// Завдання 1: Зміна кольору фону
// ==========================================
document.getElementById('colorSelect').addEventListener('change', function() {
    document.body.style.backgroundColor = this.value;
});

// ==========================================
// Завдання 2: Логічна операція (подія onMouseOver - НКК)
// ==========================================
document.getElementById('btnLogicTest').addEventListener('mouseover', function() {
    let options = document.getElementsByName('logicAnswer');
    let selectedValue = null;
    
    for (let opt of options) {
        if (opt.checked) {
            selectedValue = opt.value;
            break;
        }
    }

    if (selectedValue === "0") {
        alert("Правильно! 1 І 0 дорівнює 0.");
    } else if (selectedValue === "1") {
        alert("Помилка. Операція 'І' дає 1 тільки якщо обидва операнди дорівнюють 1.");
    } else {
        alert("Будь ласка, оберіть варіант відповіді перед перевіркою.");
    }
});

// ==========================================
// Завдання 3: Тест для початкових класів
// ==========================================
document.getElementById('btnSchoolTest').addEventListener('click', function() {
    let options = document.getElementsByName('schoolAnswer');
    let selectedValue = null;
    
    for (let opt of options) {
        if (opt.checked) {
            selectedValue = opt.value;
            break;
        }
    }

    if (selectedValue === "dog") {
        alert("Молодець! Правильна відповідь.");
    } else if (selectedValue) {
        alert("Неправильно, спробуй ще раз!");
    } else {
        alert("Ви не обрали жодного варіанту.");
    }
});

// ==========================================
// Завдання 4: Форма реєстрації
// ==========================================
document.getElementById('regForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Запобігаємо перезавантаженню сторінки
    alert("Дані успішно 'відправлено' на сервер! (Імітація)");
});

// ==========================================
// Завдання 5: Обчислення суми двох чисел
// ==========================================
document.getElementById('btnCalcSum').addEventListener('click', function() {
    let num1 = parseFloat(document.getElementById('num1').value);
    let num2 = parseFloat(document.getElementById('num2').value);
    
    if (isNaN(num1) || isNaN(num2)) {
        alert("Будь ласка, введіть коректні числа в обидва поля.");
        return;
    }
    
    let sum = num1 + num2;
    
    // Вивід у поле
    document.getElementById('sumResult').value = sum;
    // Вивід у діалогове вікно
    alert("Сума чисел дорівнює: " + sum);
});