const list = document.getElementById("memberList");
const formTitle = document.getElementById("formTitle");
const editIndexInput = document.getElementById("editIndex");

const DELETE_PASSWORD = "silas";

/* CARREGA DADOS SALVOS */
let members = JSON.parse(localStorage.getItem("members")) || [];
let currentFilter = "Todos";

/* SALVA NO LOCALSTORAGE */
function saveMembers() {
    localStorage.setItem("members", JSON.stringify(members));
}

/* RENDERIZA LISTA */
function renderList() {
    list.innerHTML = "";

    const filteredMembers =
        currentFilter === "Todos"
            ? members
            : members.filter(m => m.ministry === currentFilter);

    filteredMembers.forEach((m, i) => {
        list.innerHTML += `
            <tr>
                <td data-label="Nome">${m.name}</td>
                <td data-label="Telefone">${m.phone}</td>
                <td data-label="Ministério">${m.ministry}</td>
                <td data-label="Ações">
                    <button class="edit" onclick="editMember(${members.indexOf(m)})">Editar</button>
                    <button class="delete" onclick="deleteMember(${members.indexOf(m)})">Excluir</button>
                </td>
            </tr>
        `;
    });
}

/* ADICIONAR / EDITAR */
document.querySelector(".btn-add").addEventListener("click", () => {
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const ministry = document.getElementById("ministry").value.trim();

    if (!name || !ministry) {
        alert("Preencha o nome e o ministério");
        return;
    }

    if (editIndexInput.value === "") {
        members.push({ name, phone, ministry });
    } else {
        members[editIndexInput.value] = { name, phone, ministry };
    }

    saveMembers();
    cancelEdit();
    renderList();
});

/* EDITAR */
function editMember(i) {
    document.getElementById("name").value = members[i].name;
    document.getElementById("phone").value = members[i].phone;
    document.getElementById("ministry").value = members[i].ministry;

    editIndexInput.value = i;
    formTitle.innerText = "Editar Membro";
}

/* CANCELAR */
function cancelEdit() {
    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("ministry").value = "";
    editIndexInput.value = "";
    formTitle.innerText = "Adicionar Membro";
}

/* EXCLUIR COM SENHA */
function deleteMember(i) {
    const password = prompt("Digite a senha para excluir:");

    if (password === DELETE_PASSWORD) {
        members.splice(i, 1);
        saveMembers();
        renderList();
    } else {
        alert("Senha incorreta!");
    }
}

/* ========================= */
/* FILTRO POR MINISTÉRIO */
/* ========================= */
function filterByMinistry(ministry) {
    currentFilter = ministry;
    renderList();
}

/* ========================= */
/* MINISTÉRIO DROPDOWN */
/* ========================= */
function toggleMinistry() {
    const list = document.getElementById("ministryList");
    list.style.display = list.style.display === "block" ? "none" : "block";
}

function selectMinistry(name) {
    document.getElementById("ministry").value = name;
    document.getElementById("ministryList").style.display = "none";
}

/* FECHA LISTA AO CLICAR FORA */
document.addEventListener("click", function (e) {
    const input = document.getElementById("ministry");
    const list = document.getElementById("ministryList");

    if (!input.contains(e.target) && !list.contains(e.target)) {
        list.style.display = "none";
    }
});

/* MOSTRA LISTA AO ABRIR SITE */
renderList();

/* ========================= */
/* BOTÕES DE FILTRO (AUTOMÁTICO) */
/* ========================= */
window.addEventListener("load", () => {
    const table = document.querySelector(".table-card");

    if (!table) return;

    const filterDiv = document.createElement("div");
    filterDiv.style.marginBottom = "20px";
    filterDiv.innerHTML = `
        <strong>Filtrar por ministério:</strong>
        <button onclick="filterByMinistry('Todos')">Todos</button>
        <button onclick="filterByMinistry('Gileade 1')">Gileade 1</button>
        <button onclick="filterByMinistry('Gileade 2')">Gileade 2</button>
        <button onclick="filterByMinistry('Gileade 3')">Gileade 3</button>
        <button onclick="filterByMinistry('Sílo')">Sílo</button>
    `;

    table.prepend(filterDiv);
});