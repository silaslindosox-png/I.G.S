const list = document.getElementById("memberList");
const formTitle = document.getElementById("formTitle");
const editIndexInput = document.getElementById("editIndex");

let members = [];
const DELETE_PASSWORD = "silas";

/* RENDERIZA LISTA */
function renderList() {
    list.innerHTML = "";
    members.forEach((m, i) => {
        list.innerHTML += `
            <tr>
                <td>${m.name}</td>
                <td>${m.phone}</td>
                <td>${m.ministry}</td>
                <td>
                    <button class="edit" onclick="editMember(${i})">Editar</button>
                    <button class="delete" onclick="deleteMember(${i})">Excluir</button>
                </td>
            </tr>
        `;
    });
}

/* ADICIONAR / EDITAR */
document.querySelector(".btn-add").addEventListener("click", () => {
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const ministry = document.getElementById("ministry").value;

    if (!name || !ministry) {
        alert("Preencha nome e ministério");
        return;
    }

    if (editIndexInput.value === "") {
        members.push({ name, phone, ministry });
    } else {
        members[editIndexInput.value] = { name, phone, ministry };
    }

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
        renderList();
    } else {
        alert("Senha incorreta!");
    }
}

/* MINISTÉRIO DROPDOWN */
function toggleMinistry() {
    const list = document.getElementById("ministryList");
    list.style.display = list.style.display === "block" ? "none" : "block";
}

function selectMinistry(name) {
    document.getElementById("ministry").value = name;
    document.getElementById("ministryList").style.display = "none";
}

document.addEventListener("click", function (e) {
    const input = document.getElementById("ministry");
    const list = document.getElementById("ministryList");

    if (!input.contains(e.target) && !list.contains(e.target)) {
        list.style.display = "none";
    }
});