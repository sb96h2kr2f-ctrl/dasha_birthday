const journal = document.getElementById("journal");

const nextButton = document.getElementById("nextPage");
const prevButton = document.getElementById("prevPage");

const sheets = [...document.querySelectorAll(".sheet")];

let currentPage = 0;
let isAnimating = false;


/* ПОРЯДОК ЛИСТОВ */

function updateLayers() {

    sheets.forEach((sheet, index) => {

        if (index < currentPage) {
            sheet.style.zIndex = index + 1;
        } else {
            sheet.style.zIndex = sheets.length - index;
        }

    });

}


/* ПОЛОЖЕНИЕ КНИГИ */

function updateBookPosition() {

    journal.classList.toggle(
        "closed-front",
        currentPage === 0
    );

    journal.classList.toggle(
        "closed-back",
        currentPage === sheets.length
    );

}


/* УПРАВЛЕНИЕ УГОЛКАМИ */

function updateButtons() {

    prevButton.disabled =
        isAnimating || currentPage === 0;

    nextButton.disabled =
        isAnimating || currentPage === sheets.length;

}


/* ОСТАНОВКА ВИДЕО */

function pauseVideo() {

    document.querySelectorAll("video").forEach(video => {
        video.pause();
    });

}


/* ПЕРЕЛИСТЫВАНИЕ ВПЕРЁД */

nextButton.addEventListener("click", () => {

    if (isAnimating || currentPage >= sheets.length) return;

    isAnimating = true;

    pauseVideo();

    const sheet = sheets[currentPage];

    sheet.style.zIndex = sheets.length + 10;

    sheet.classList.add("flipped");

    currentPage++;

    updateBookPosition();
    updateButtons();

    setTimeout(() => {

        isAnimating = false;

        updateLayers();
        updateButtons();

    }, 1000);

});


/* ПЕРЕЛИСТЫВАНИЕ НАЗАД */

prevButton.addEventListener("click", () => {

    if (isAnimating || currentPage <= 0) return;

    isAnimating = true;

    pauseVideo();

    currentPage--;

    const sheet = sheets[currentPage];

    sheet.style.zIndex = sheets.length + 10;

    sheet.classList.remove("flipped");

    updateBookPosition();
    updateButtons();

    setTimeout(() => {

        isAnimating = false;

        updateLayers();
        updateButtons();

    }, 1000);

});


/* НАЧАЛЬНОЕ СОСТОЯНИЕ */

updateLayers();
updateBookPosition();
updateButtons();
/* КОНВЕРТ НА ЗАДНЕЙ ОБЛОЖКЕ */

const giftEnvelope = document.getElementById("giftEnvelope");

if (giftEnvelope) {
    giftEnvelope.addEventListener("click", () => {
        giftEnvelope.classList.toggle("open");
    });
}
/* ПЕРЕЛИСТЫВАНИЕ С КЛАВИАТУРЫ */

document.addEventListener("keydown", (event) => {

    // Не мешаем управлению видеоплеером
    if (event.target.closest("video, input, textarea")) return;

    if (event.repeat || isAnimating) return;

    if (event.key === "ArrowRight") {
        event.preventDefault();
        nextButton.click();
    }

    if (event.key === "ArrowLeft") {
        event.preventDefault();
        prevButton.click();
    }

});