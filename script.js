/* =====================================================
   NAVBAR
===================================================== */

const menuBtn =
    document.getElementById("menuBtn");

const nav =
    document.getElementById("nav");


menuBtn.onclick = () => {

    nav.classList.toggle("active");

};


document
    .querySelectorAll("nav a")
    .forEach(link => {

        link.onclick = () => {

            nav.classList.remove("active");

        };

    });



/* =====================================================
   DARK MODE
===================================================== */

const themeBtn =
    document.getElementById("themeBtn");


themeBtn.onclick = () => {

    document.body.classList.toggle("dark");


    if (
        document.body.classList.contains("dark")
    ) {

        themeBtn.textContent = "☀️";

        localStorage.setItem(
            "theme",
            "dark"
        );

    } else {

        themeBtn.textContent = "🌙";

        localStorage.setItem(
            "theme",
            "light"
        );

    }

};


if (
    localStorage.getItem("theme")
    === "dark"
) {

    document.body.classList.add("dark");

    themeBtn.textContent = "☀️";

}



/* =====================================================
   LANGUAGE
===================================================== */

const languageBtn =
    document.getElementById(
        "languageBtn"
    );

let english = false;


languageBtn.onclick = () => {

    english = !english;

    languageBtn.textContent =
        english ? "ID" : "EN";


    const navLinks =
        document.querySelectorAll(
            "nav a"
        );


    const indo = [
        "Suci",
        "Profile",
        "Pendidikan",
        "Cita-cita",
        "Skill",
        "Karya",
        "Album",
        "Musik",
        "Kontak"
    ];


    const eng = [
        "Suci",
        "Profile",
        "Education",
        "Dream",
        "Skills",
        "Works",
        "Album",
        "Music",
        "Contact"
    ];


    navLinks.forEach(
        (link,index) => {

            link.textContent =
                english
                    ? eng[index]
                    : indo[index];

        }
    );

};



/* =====================================================
   SCROLL ANIMATION
===================================================== */

const revealObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting
                ) {

                    entry.target.classList.add(
                        "show"
                    );

                }

            });

        },

        {
            threshold: .1
        }

    );


document
    .querySelectorAll(".reveal")
    .forEach(element => {

        revealObserver.observe(element);

    });



/* =====================================================
   BUKA HALAMAN APLIKASI
===================================================== */

function openPage(id) {

    const page =
        document.getElementById(id);


    page.classList.add("active");


    document.body.style.overflow =
        "hidden";

}


function closePage(id) {

    const page =
        document.getElementById(id);


    page.classList.remove("active");


    document.body.style.overflow =
        "";

}



/* =====================================================
   KASIR
===================================================== */

let cashierItems = [];


function formatRupiah(number) {

    return new Intl.NumberFormat(
        "id-ID",
        {
            style: "currency",
            currency: "IDR",
            maximumFractionDigits: 0
        }
    ).format(number);

}


function addCashierItem() {

    const name =
        document
            .getElementById("itemName")
            .value
            .trim();


    const price =
        Number(
            document
                .getElementById("itemPrice")
                .value
        );


    const qty =
        Number(
            document
                .getElementById("itemQty")
                .value
        ) || 1;


    if (!name || !price) {

        alert(
            "Isi nama barang dan harga."
        );

        return;

    }


    cashierItems.push({

        name:
            name,

        price:
            price,

        qty:
            qty

    });


    document
        .getElementById("itemName")
        .value = "";


    document
        .getElementById("itemPrice")
        .value = "";


    renderCashier();

}


function renderCashier() {

    const list =
        document.getElementById(
            "cashierList"
        );


    let total = 0;


    if (
        cashierItems.length === 0
    ) {

        list.innerHTML =
            "<p>Belum ada barang.</p>";

    } else {

        list.innerHTML =
            cashierItems
                .map(
                    (item,index) => {

                        const subtotal =
                            item.price *
                            item.qty;


                        total +=
                            subtotal;


                        return `

                        <div class="cashier-row">

                            <span>
                                ${item.name}
                                × ${item.qty}
                            </span>

                            <strong>
                                ${formatRupiah(subtotal)}

                                <button
                                    onclick="removeCashierItem(${index})"
                                >
                                    ×
                                </button>

                            </strong>

                        </div>

                        `;

                    }
                )
                .join("");

    }


    document
        .getElementById(
            "cashierTotal"
        )
        .textContent =
        formatRupiah(total);

}


function removeCashierItem(index) {

    cashierItems.splice(
        index,
        1
    );

    renderCashier();

}


renderCashier();



/* =====================================================
   PERPUSTAKAAN
===================================================== */

let libraryBooks = [

    {
        title:
            "Laskar Pelangi",

        author:
            "Andrea Hirata",

        borrowed:
            false
    },


    {
        title:
            "Bumi",

        author:
            "Tere Liye",

        borrowed:
            false
    },


    {
        title:
            "Negeri 5 Menara",

        author:
            "Ahmad Fuadi",

        borrowed:
            false
    }

];


function addLibraryBook() {

    const title =
        document
            .getElementById(
                "bookTitle"
            )
            .value
            .trim();


    const author =
        document
            .getElementById(
                "bookAuthor"
            )
            .value
            .trim();


    if (!title) {

        alert(
            "Masukkan judul buku."
        );

        return;

    }


    libraryBooks.push({

        title:
            title,

        author:
            author ||
            "Tidak diketahui",

        borrowed:
            false

    });


    document
        .getElementById(
            "bookTitle"
        )
        .value = "";


    document
        .getElementById(
            "bookAuthor"
        )
        .value = "";


    renderLibrary();

}


function renderLibrary() {

    const list =
        document.getElementById(
            "libraryList"
        );


    const search =
        document
            .getElementById(
                "librarySearch"
            )
            .value
            .toLowerCase();


    const filtered =
        libraryBooks.filter(book => {

            return (

                book.title +
                " " +
                book.author

            )
                .toLowerCase()
                .includes(search);

        });


    if (
        filtered.length === 0
    ) {

        list.innerHTML =
            "<p>Buku tidak ditemukan.</p>";

        return;

    }


    list.innerHTML =
        filtered
            .map(
                book => {

                    const index =
                        libraryBooks.indexOf(
                            book
                        );


                    return `

                    <div class="library-book">

                        <div class="book-icon">
                            📖
                        </div>

                        <div class="book-info">

                            <strong>
                                ${book.title}
                            </strong>

                            <small>
                                ${book.author}
                            </small>

                        </div>


                        <span class="book-status
                            ${
                                book.borrowed
                                ? "borrowed"
                                : "available"
                            }">

                            ${
                                book.borrowed
                                ? "DIPINJAM"
                                : "TERSEDIA"
                            }

                        </span>


                        <button
                            onclick="toggleBorrow(${index})"
                        >

                            ${
                                book.borrowed
                                ? "Kembalikan"
                                : "Pinjam"
                            }

                        </button>

                    </div>

                    `;

                }
            )
            .join("");

}


function toggleBorrow(index) {

    libraryBooks[index].borrowed =
        !libraryBooks[index].borrowed;


    renderLibrary();

}


renderLibrary();



/* =====================================================
   UNDANGAN
===================================================== */

let attendanceChoice = "";


function chooseAttendance(
    status,
    button
) {

    attendanceChoice =
        status;


    document
        .querySelectorAll(
            ".attendance-buttons button"
        )
        .forEach(btn => {

            btn.classList.remove(
                "selected"
            );

        });


    button.classList.add(
        "selected"
    );

}


function sendAttendance() {

    const name =
        document
            .getElementById(
                "guestName"
            )
            .value
            .trim();


    if (!name) {

        alert(
            "Masukkan nama kamu."
        );

        return;

    }


    if (!attendanceChoice) {

        alert(
            "Pilih kehadiran terlebih dahulu."
        );

        return;

    }


    document
        .getElementById(
            "attendanceResult"
        )
        .innerHTML = `

            💗 Terima kasih
            <b>${name}</b>!

            <br>

            Status:
            <b>${attendanceChoice}</b>

        `;

}



/* =====================================================
   MUSIC
===================================================== */

const musicInput =
    document.getElementById(
        "musicInput"
    );


const musicPlayer =
    document.getElementById(
        "musicPlayer"
    );


musicInput.onchange =
    event => {

        const file =
            event.target.files[0];


        if (!file)
            return;


        musicPlayer.src =
            URL.createObjectURL(
                file
            );


        musicPlayer.play();

    };



/* =====================================================
   GAME SELECTION
===================================================== */

function selectGame(game) {

    document
        .querySelectorAll(
            ".game-screen"
        )
        .forEach(screen => {

            screen.classList.remove(
                "active"
            );

        });


    document
        .getElementById(
            game + "Game"
        )
        .classList.add(
            "active"
        );

}



/* =====================================================
   GAME 1 - CLICK
===================================================== */

let clickScore = 0;


function increaseScore() {

    clickScore++;


    document
        .getElementById(
            "clickScore"
        )
        .textContent =
        clickScore;

}



/* =====================================================
   GAME 2 - TEBAK ANGKA
===================================================== */

let secretNumber =
    Math.floor(
        Math.random() * 20
    ) + 1;


function checkGuess() {

    const guess =
        Number(
            document
                .getElementById(
                    "guessNumber"
                )
                .value
        );


    const message =
        document.getElementById(
            "guessMessage"
        );


    if (!guess) {

        message.textContent =
            "Masukkan angka terlebih dahulu.";

        return;

    }


    if (
        guess === secretNumber
    ) {

        message.textContent =
            "🎉 Benar! Kamu hebat!";


        secretNumber =
            Math.floor(
                Math.random() * 20
            ) + 1;

    }

    else if (
        guess < secretNumber
    ) {

        message.textContent =
            "⬆️ Terlalu kecil!";

    }

    else {

        message.textContent =
            "⬇️ Terlalu besar!";

    }

}



/* =====================================================
   GAME 3 - SUIT
===================================================== */

function playRPS(user) {

    const choices = [
        "✊",
        "✋",
        "✌️"
    ];


    const computer =
        choices[
            Math.floor(
                Math.random()
                * choices.length
            )
        ];


    let result;


    if (
        user === computer
    ) {

        result =
            `Seri! Aku juga ${computer}`;

    }

    else if (

        (
            user === "✊" &&
            computer === "✌️"
        )

        ||

        (
            user === "✋" &&
            computer === "✊"
        )

        ||

        (
            user === "✌️" &&
            computer === "✋"
        )

    ) {

        result =
            `Kamu ${user} — Aku ${computer}. Kamu menang! 🎉`;

    }

    else {

        result =
            `Kamu ${user} — Aku ${computer}. Aku menang! 😆`;

    }


    document
        .getElementById(
            "rpsMessage"
        )
        .textContent =
        result;

}



/* =====================================================
   GAME 4 - MEMORY
===================================================== */

const memorySymbols = [

    "🌸",
    "🎀",
    "🦋",
    "🌷",
    "⭐",
    "🍓",
    "🌙",
    "☁️"

];


let memoryFirst = null;

let memoryLocked = false;

let memoryFound = 0;


function startMemory() {

    memoryFirst = null;

    memoryLocked = false;

    memoryFound = 0;


    const cards =
        [
            ...memorySymbols,
            ...memorySymbols
        ]
        .sort(
            () => Math.random() - .5
        );


    document
        .getElementById(
            "memoryBoard"
        )
        .innerHTML =

        cards
            .map(
                symbol => {

                    return `

                    <button
                        class="memory-card"
                        data-symbol="${symbol}"
                        onclick="flipMemory(this)"
                    >
                        ?
                    </button>

                    `;

                }
            )
            .join("");


    document
        .getElementById(
            "memoryMessage"
        )
        .textContent = "";

}


function flipMemory(card) {

    if (

        memoryLocked ||

        card.classList.contains(
            "open"
        )

    ) {

        return;

    }


    card.textContent =
        card.dataset.symbol;


    card.classList.add(
        "open"
    );


    if (!memoryFirst) {

        memoryFirst =
            card;

        return;

    }


    if (

        memoryFirst.dataset.symbol ===
        card.dataset.symbol

    ) {

        memoryFound++;

        memoryFirst = null;


        if (
            memoryFound ===
            memorySymbols.length
        ) {

            document
                .getElementById(
                    "memoryMessage"
                )
                .textContent =
                "🏆 Semua pasangan ditemukan!";

        }

    }

    else {

        memoryLocked = true;


        setTimeout(() => {

            card.textContent =
                "?";

            memoryFirst.textContent =
                "?";


            card.classList.remove(
                "open"
            );


            memoryFirst.classList.remove(
                "open"
            );


            memoryFirst =
                null;

            memoryLocked =
                false;

        }, 650);

    }

}


startMemory();



/* =====================================================
   GAME 5 - HEART
===================================================== */

let heartScore = 0;


function heartClick() {

    heartScore++;


    document
        .getElementById(
            "heartScore"
        )
        .textContent =
        heartScore;

}