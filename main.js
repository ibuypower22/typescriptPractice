var Colors;
(function (Colors) {
    Colors["Gray"] = "Gray";
    Colors["Green"] = "Green";
    Colors["Violet"] = "Violet";
})(Colors || (Colors = {}));
var colorSelector = document.getElementById("color_selector");
var runButton = document.getElementById("script_run_button");
var resultDiv = document.getElementById("result_div");
var nameInput = document.getElementById("name");
var ageInput = document.getElementById("age");
var hobbyInput = document.getElementById("hobby");
var experienceInput = document.getElementById("experience");
colorSelector.addEventListener("change", function () {
    var value = colorSelector.value;
    if (Colors[value]) {
        document.body.style.backgroundColor = Colors[value];
    }
});
function isValidName(name) {
    return /^[A-Za-zА-Яа-яЇїІіЄєҐґ'’\s-]+$/.test(name);
}
function greeting(name, age, hobby, experience) {
    var message = "\u041F\u0440\u0438\u0432\u0456\u0442 ".concat(name, ", ").concat(age, "!");
    if (hobby && experience !== undefined) {
        var experienceMessage = "";
        if (experience > 5) {
            experienceMessage = "\u0412\u0430\u0443, \u0442\u0438 \u0441\u043F\u0440\u0430\u0432\u0436\u043D\u0456\u0439 \u0435\u043A\u0441\u043F\u0435\u0440\u0442 \u0443 ".concat(hobby, "!");
        }
        else if (experience >= 1) {
            experienceMessage = "\u0427\u0443\u0434\u043E\u0432\u043E, \u0442\u0438 \u0432\u0436\u0435 \u043C\u0430\u0454\u0448 \u0434\u043E\u0441\u0432\u0456\u0434 \u0443 ".concat(hobby, ".");
        }
        else {
            experienceMessage = "\u0412\u0441\u0435 \u043F\u043E\u043F\u0435\u0440\u0435\u0434\u0443! \u041F\u043E\u0447\u0438\u043D\u0430\u0442\u0438 \u043D\u043E\u0432\u0435 \u0445\u043E\u0431\u0456 \u2014 \u0446\u0435 \u0446\u0456\u043A\u0430\u0432\u043E.";
        }
        message += " \u0422\u0432\u043E\u0454 \u0445\u043E\u0431\u0456 \u2014 ".concat(hobby, ". ").concat(experienceMessage);
    }
    return message;
}
runButton.addEventListener("click", function () {
    var userName = nameInput.value.trim();
    var userAgeStr = ageInput.value.trim();
    if (!userName || !userAgeStr) {
        resultDiv.textContent = "Введіть ім'я та вік!";
        return;
    }
    if (!isValidName(userName)) {
        resultDiv.textContent = "Ім'я повинно містити тільки букви!";
        return;
    }
    var userAge = parseInt(userAgeStr);
    if (isNaN(userAge) || userAge < 1) {
        resultDiv.textContent = "Вік повинен бути числом від 1 і більше!";
        resultDiv.style.display = "block";
        return;
    }
    // Берем хобби и опыт, если они есть
    var hobby = hobbyInput === null || hobbyInput === void 0 ? void 0 : hobbyInput.value.trim();
    var experience = experienceInput ? parseInt(experienceInput.value) : undefined;
    var userGreeting = greeting(userName, userAge, hobby || undefined, experience);
    resultDiv.innerHTML = "<p>".concat(userGreeting, "</p>");
    var colorsList = "<ul>";
    for (var color in Colors) {
        var value = Colors[color];
        colorsList += "<li>".concat(value, "</li>");
    }
    colorsList += "</ul>";
    resultDiv.innerHTML += colorsList;
    resultDiv.style.display = "block";
});
