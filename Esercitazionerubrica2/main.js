let contactwrapper = document.querySelector("#contactwrapper");
let showcontactBtn = document.querySelector("#showcontact");
let addBtn = document.querySelector("#addBtn");
let nomeInput = document.querySelector("#nomeContatto");
let numeroInput = document.querySelector("#numeroContatto");

let rubrica = {
    listacontatti: [
        { nomeContatto: "Laura", numero: 3343434334 },
        { nomeContatto: "Sara", numero: 3344434334 },
        { nomeContatto: "Sveva", numero: 3343434334 },
    ],

    showcontact: function () {
        contactwrapper.innerHTML = "";

        this.listacontatti.forEach((contatto, i) => {
            let div = document.createElement('div');
            div.classList.add('col-12', 'col-lg-6');

            div.innerHTML = `
                <div class="card card-custom p-2">
                    <div class="card-body">
                        <h5 class="card-title">Nome: ${contatto.nomeContatto}</h5>
                        <p class="card-text">Num: ${contatto.numero}</p>
                        <i class="fa-solid fa-trash i-custom delete-icon" data-index="${i}"></i>
                    </div>
                </div>
            `;
            contactwrapper.appendChild(div);
        });

        let deleteIcons = document.querySelectorAll(".delete-icon");
        deleteIcons.forEach((icona) => {
            icona.addEventListener('click', () => {
                let index = icona.getAttribute("data-index");
                this.listacontatti.splice(index, 1);
                this.showcontact();
            });
        });
    },

    addcontact: function (newname, newnumber) {
        if (newname.trim() !== "" && newnumber.trim() !== "") {
            this.listacontatti.push({ nomeContatto: newname, numero: newnumber });
            this.showcontact();
        } else {
            alert("Per favore, inserisci sia il nome che il numero.");
        }
    }
};

let isVisible = false;

showcontactBtn.addEventListener('click', () => {
    if (!isVisible) {
        rubrica.showcontact();
        isVisible = true;
        showcontactBtn.innerHTML = "Hide contacts";
    } else {
        contactwrapper.innerHTML = '';
        isVisible = false;
        showcontactBtn.innerHTML = "Show contacts";
    }
});

addBtn.addEventListener("click", () => {
    rubrica.addcontact(nomeInput.value, numeroInput.value);
    nomeInput.value = '';
    numeroInput.value = '';
    
    if (!isVisible) {
        isVisible = true;
        showcontactBtn.innerHTML = "Hide contacts";
    }
});