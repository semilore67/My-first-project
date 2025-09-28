
const formTag= document.getElementById ('mrrm');
const userTable = document.querySelector("#user-table tbody");

const formDataArray=[]
let editIndex = null;

function saveToSession (users) {
    sessionStorage.setItem("users",JSON.stringify(users));
}

function getUsers() {
    return JSON.parse(sessionStorage.getItem("users"))  || [];
}

const dataList= document.getElementById('datalist')
if (!formTag) {
    console.error ('form not found');
}

formTag.addEventListener('submit',function(event){
    event.preventDefault()
    const name =document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();

    if (!name || !email || !phone) {
        alert('All fields are required to submit');
        return;
    }
          
    const newEntry={name,email,phone}

    if (editIndex === null){
    formDataArray.push(newEntry)
    } else {
        formDataArray[editIndex] = newEntry
        editIndex = null;
    }
    saveUsers(formDataArray);
    formTag.reset();

    dataList.innerHTML=formDataArray.map((entry,index)=>`<li>${entry.name},
    ${entry.email}${entry.phone}</li>`)
       renderUsers();
});

function renderUsers () {
    const users = getUsers();
    userTable.innerHTML = "";
    users.forEach((user, index) => {
        const row = document.createElement("tr");
        row.innerHTML =`
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>${user.phone}</td>
      <td>s
        <button onclick="editUser(${index})">Edit</button>
        <button onclick="deleteUser(${index})">Delete</button>
      </td>
    `;

    userTable.appendChild(row);
    });
    console.log (users);
}


window.editUser = function(index) {
    const users = getUsers();
    const user = users[index];  
    document .getElementById("name").value= user.name;
        document .getElementById("email").value= user.email;
          document .getElementById("email").value = user.phone;
 editIndex = index;         
}

window.deleteUser = function(index){
    let users = getUsers()
    users.splice(index, 1);
    saveUsers(users);
    renderUsers();
}

renderUsers();