// Массив объектов: каждое направление хранит название, описание и идентификатор.
const services = [
    { id: "diagnostics", image: "images/diagnostics.webp", title: "Компьютерная диагностика", text: "Чтение ошибок, анализ параметров и объяснение результатов проверки.", icon: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4M6 11h3l2-4 3 7 2-3h2"/>' },
    { id: "electric", image: "images/electric.webp", title: "Автоэлектрика", text: "Поиск неисправностей проводки, датчиков и электронных блоков.", icon: '<path d="m13 2-9 12h7l-1 8 10-12h-7z"/>' },
    { id: "ecu", image: "images/ecu.webp", title: "Программирование ЭБУ", text: "Кодирование и адаптация блоков при наличии совместимости и правомерного доступа.", icon: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/><rect x="10" y="10" width="4" height="4"/>' },
    { id: "media", image: "images/multimedia.webp", title: "Мультимедиа", text: "Настройка мультимедиа, установка камер, парктроников и дополнительной электроники.", icon: '<rect x="2" y="4" width="20" height="15" rx="2"/><path d="m10 8 6 4-6 4zM8 22h8"/>' },
    { id: "language", image: "images/localization.webp", title: "Русификация", text: "Настройка языка и интерфейсов совместимых систем с учётом ограничений производителя.", icon: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-5 5-5 13 0 18m0-18c5 5 5 13 0 18"/>' },
    { id: "mobile", image: "images/mobile.webp", title: "Выездная диагностика", text: "Первичная оценка неисправности на месте у клиента или партнёра.", icon: '<path d="M3 16V7h12v9m0-6h4l3 4v2h-3M3 16h3m4 0h5"/><circle cx="8" cy="17" r="3"/><circle cx="17" cy="17" r="3"/>' }
];
const cards = document.getElementById("serviceCards");
const serviceSelect = document.getElementById("serviceSelect");
// Цикл создаёт карточку и вариант выбора для каждого элемента массива.
for (const service of services) {
    const card = document.createElement("article");
    card.className = "service-card";
    card.innerHTML = `<img class="service-image" src="${service.image}" alt="" loading="lazy" width="1100" height="619"><div class="service-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${service.icon}</svg></div><h3>${service.title}</h3><p>${service.text}</p><span class="price">По согласованию</span><button class="outline" type="button" data-service="${service.id}">Выбрать услугу</button>`;
    cards.append(card);
    serviceSelect.add(new Option(service.title, service.id));
}
serviceSelect.add(new Option("Корпоративное сотрудничество", "partners"));
const bookingModal = document.getElementById("bookingModal");
const bookingForm = document.getElementById("bookingForm");
const bookingStatus = document.getElementById("bookingStatus");
const customerPhone = document.getElementById("customerPhone");
function openModal(serviceId) {
    serviceSelect.value = serviceId;
    bookingStatus.textContent = "";
    bookingModal.showModal();
}
for (const button of document.querySelectorAll("[data-service]")) {
    button.addEventListener("click", function () {
        openModal(button.dataset.service);
    });
}
document.getElementById("closeModal").addEventListener("click", function () { bookingModal.close(); });
customerPhone.addEventListener("input", function () {
    customerPhone.value = customerPhone.value.replace(/\D/g, "").slice(0, 10);
});
bookingForm.addEventListener("input", function () { bookingStatus.textContent = ""; });
bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();
    bookingStatus.textContent = "Онлайн-запись пока недоступна. Заявка не отправлена.";
});
