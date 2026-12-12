// 1. Två arrays som lagrar namnen i minnet.
const niceNames = ["Anna", "Erik", "Sara"];
const naughtyNames = ["Johan", "Omar"];

// 2. Hämta HTML-elementen från sidan (DOM).
const niceForm = document.getElementById("niceForm");
const naughtyForm = document.getElementById("naughtyForm");
const niceName = document.getElementById("niceName");
const naughtyName = document.getElementById("naughtyName");
const niceList = document.getElementById("niceList");
const naughtyList = document.getElementById("naughtyList");

// 3. Visa namnen från en array i en HTML-lista.
function showList(names, list) {
    // Töm HTML-listan innan den byggs upp på nytt.
    list.innerHTML = "";

    for (const name of names) {
        const listItem = document.createElement("li");
        listItem.textContent = name;
        list.appendChild(listItem);
    }
}

// 4. Lägg till ett namn i Nice List.
function addNiceName(event) {
    event.preventDefault(); // Förhindra att sidan laddas om.

    const name = niceName.value.trim();

    if (name === "") {
        return;
    }

    niceNames.push(name);
    showList(niceNames, niceList);
    niceName.value = "";
    niceName.focus();
}

// 5. Lägg till ett namn i Naughty List.
function addNaughtyName(event) {
    event.preventDefault();

    const name = naughtyName.value.trim();

    if (name === "") {
        return;
    }

    naughtyNames.push(name);
    showList(naughtyNames, naughtyList);
    naughtyName.value = "";
    naughtyName.focus();
}

// 6. Lyssna när användaren skickar ett formulär.
niceForm.addEventListener("submit", addNiceName);
naughtyForm.addEventListener("submit", addNaughtyName);

// 7. Visa startvärdena när sidan öppnas.
showList(niceNames, niceList);
showList(naughtyNames, naughtyList);
