// Задания 1 и 2: объект книги и его метод с использованием this.
const book = {
    title: "Мастер и Маргарита",
    author: "Михаил Булгаков",
    year: 1967,
    genre: "роман",
    describe() {
        return `${this.title} — ${this.author}, ${this.year} г.`;
    }
};

// Задание 1: вывод свойств книги через точечную и скобочную нотацию.
document.getElementById("show-book").addEventListener("click", function () {
    const result = [
        `Точечная нотация: ${book.title}, ${book.author}, ${book.year}, ${book.genre}`,
        `Скобочная нотация: ${book["title"]}, ${book["author"]}, ${book["year"]}, ${book["genre"]}`
    ];
    console.log(...result);
    document.getElementById("book-result").textContent = result.join("\n");
});

// Задание 2: вызов метода объекта и вывод результата.
document.getElementById("show-method").addEventListener("click", function () {
    document.getElementById("method-result").textContent = book.describe();
});

// Задание 3: объект, у которого проверяется и удаляется свойство publisher.
const bookInfo = { title: "Пример", publisher: "Издательство" };

// Задание 3: проверка свойства операторами in и hasOwnProperty(), затем его удаление.
document.getElementById("check-property").addEventListener("click", function () {
    const result = [
        `"publisher" in bookInfo: ${"publisher" in bookInfo}`,
        `bookInfo.hasOwnProperty("publisher"): ${bookInfo.hasOwnProperty("publisher")}`
    ];
    delete bookInfo.publisher;
    result.push(`После delete, "publisher" in bookInfo: ${"publisher" in bookInfo}`);
    result.push(`После delete, hasOwnProperty("publisher"): ${bookInfo.hasOwnProperty("publisher")}`);
    document.getElementById("property-result").textContent = result.join("\n");
});

// Задание 4: объект со свойствами для демонстрации способов перебора.
const bookProperties = {
    title: book.title,
    author: book.author,
    year: book.year,
    genre: book.genre
};

// Задание 4: вывод свойств через for...in и методы Object.keys/values/entries.
document.getElementById("iterate-object").addEventListener("click", function () {
    const byForIn = [];
    for (const key in bookProperties) {
        if (Object.hasOwn(bookProperties, key)) {
            byForIn.push(`${key}: ${bookProperties[key]}`);
        }
    }
    document.getElementById("iteration-result").textContent = [
        `for...in:\n${byForIn.join("\n")}`,
        `Object.keys(): ${Object.keys(bookProperties).join(", ")}`,
        `Object.values(): ${Object.values(bookProperties).join(", ")}`,
        `Object.entries():\n${Object.entries(bookProperties).map(([key, value]) => `${key}: ${value}`).join("\n")}`
    ].join("\n\n");
});

// Задание 5: вложенный объект студента с адресом и улицей.
const student = {
    name: "Анна",
    address: {
        city: "Казань",
        street: { name: "Баумана", building: 12 }
    }
};

// Задание 5: чтение свойств на нескольких уровнях вложенности.
document.getElementById("show-nested").addEventListener("click", function () {
    document.getElementById("nested-result").textContent = [
        `student.name: ${student.name}`,
        `student.address.city: ${student.address.city}`,
        `student.address.street.name: ${student.address.street.name}`,
        `student.address.street.building: ${student.address.street.building}`
    ].join("\n");
});

// Задание 6: массив контактов; у каждого контакта адрес хранится во вложенном объекте.
const contacts = [
    { name: "Анна Смирнова", phone: "+7 900 111-22-33", address: { city: "Казань" } },
    { name: "Илья Петров", phone: "+7 900 222-33-44", address: { city: "Самара" } }
];

const contactList = document.getElementById("contact-list");
const contactSearch = document.getElementById("contact-search");

// Задание 6: отображение контактов с учетом поискового запроса.
function renderContacts() {
    const query = contactSearch.value.trim().toLocaleLowerCase("ru");
    const filteredContacts = contacts.filter(function (contact) {
        return `${contact.name} ${contact.phone} ${contact.address.city}`
            .toLocaleLowerCase("ru")
            .includes(query);
    });

    contactList.replaceChildren();
    document.getElementById("contact-count").textContent =
        `Найдено контактов: ${filteredContacts.length}`;

    filteredContacts.forEach(function (contact) {
        const item = document.createElement("li");
        const text = document.createElement("span");
        text.textContent = `${contact.name}, ${contact.phone}, ${contact.address.city}`;

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Удалить";
        deleteButton.addEventListener("click", function () {
            contacts.splice(contacts.indexOf(contact), 1);
            renderContacts();
        });

        item.append(text, " ", deleteButton);
        contactList.appendChild(item);
    });
}

// Задание 6: добавление нового контакта из формы справочника.
document.getElementById("contact-form").addEventListener("submit", function (event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    contacts.push({
        name: formData.get("name").trim(),
        phone: formData.get("phone").trim(),
        address: { city: formData.get("city").trim() || "Город не указан" }
    });
    event.currentTarget.reset();
    renderContacts();
});

// Задание 6: обновление списка контактов при вводе поискового запроса.
contactSearch.addEventListener("input", renderContacts);
// Первоначальное отображение контактов при загрузке страницы.
renderContacts();
