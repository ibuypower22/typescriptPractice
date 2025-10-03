enum Colors{
    Gray = "Gray",
    Green = "Green",
    Violet = "Violet"
}

const colorSelector = document.getElementById("color_selector") as HTMLSelectElement;
const runButton = document.getElementById("script_run_button") as HTMLButtonElement;
const resultDiv = document.getElementById("result_div") as HTMLDivElement;

const nameInput = document.getElementById("name") as HTMLInputElement;
const ageInput = document.getElementById("age") as HTMLInputElement;
const hobbyInput = document.getElementById("hobby") as HTMLInputElement | null;
const experienceInput = document.getElementById("experience") as HTMLInputElement | null;

colorSelector.addEventListener("change", ()=> {
    const value = colorSelector.value as keyof typeof Colors;
    if (Colors[value])
    {
        document.body.style.backgroundColor = Colors [value];
    }
});

function isValidName(name: string): boolean {
    return /^[A-Za-zА-Яа-яЇїІіЄєҐґ'’\s-]+$/.test(name);
}

function greeting(name: string, age: string | number, hobby?: string, experience?: number): string {
    let message = `Привіт ${name}, ${age}!`;

    if (hobby && experience !== undefined) {
        let experienceMessage = "";
        if (experience > 5) {
            experienceMessage = `Вау, ти справжній експерт у ${hobby}!`;
        } else if (experience >= 1) {
            experienceMessage = `Чудово, ти вже маєш досвід у ${hobby}.`;
        } else {
            experienceMessage = `Все попереду! Починати нове хобі — це цікаво.`;
        }
        message += ` Твоє хобі — ${hobby}. ${experienceMessage}`;
    }

    return message;
}

runButton.addEventListener("click", () => {
    const userName = nameInput.value.trim();
    const userAgeStr = ageInput.value.trim();

    if (!userName || !userAgeStr) {
        resultDiv.textContent = "Введіть ім'я та вік!";
        return;
    }

    if (!isValidName(userName)) {
        resultDiv.textContent = "Ім'я повинно містити тільки букви!";
        return;
    }

    const userAge = parseInt(userAgeStr);
    if (isNaN(userAge) || userAge < 1) {
        resultDiv.textContent = "Вік повинен бути числом від 1 і більше!";
        resultDiv.style.display = "block";
        return;
    }

    // Берем хобби и опыт, если они есть
    const hobby = hobbyInput?.value.trim();
    const experience = experienceInput ? parseInt(experienceInput.value) : undefined;

    const userGreeting = greeting(userName, userAge, hobby || undefined, experience);
    resultDiv.innerHTML = `<p>${userGreeting}</p>`;

    let colorsList = "<ul>";
    for (const color in Colors) {
        const value = Colors[color as keyof typeof Colors];
        colorsList += `<li>${value}</li>`;
    }
    colorsList += "</ul>";

    resultDiv.innerHTML += colorsList;
    resultDiv.style.display = "block";
});