let users = [
    {id:1, name:"Thrupthi", balance:15000},
    {id:2, name:"Rahul", balance:5000},
    {id:3, name:"Priya", balance:7000}
];

let transactionCount = 0;

showUsers();

/* Show Users */

function showUsers(){

    let usersList = document.getElementById("usersList");

    usersList.innerHTML = "";

    users.forEach(user => {

        usersList.innerHTML += `
        <li>
        ID: ${user.id} | ${user.name} | Balance: ₹${user.balance}
        </li>
        `;

    });

}

/* Add User */

function addUser(){

    let newUser = document.getElementById("newUser").value;

    if(newUser === ""){
        alert("Enter User Name");
        return;
    }

    let newId = users.length + 1;

    users.push({
        id:newId,
        name:newUser,
        balance:0
    });

    document.getElementById("totalUsers").innerText = users.length;

    showUsers();

    document.getElementById("newUser").value = "";

}

/* Send Money */

function sendMoney(){

    let senderId = Number(document.getElementById("senderId").value);
    let receiverId = Number(document.getElementById("receiverId").value);
    let amount = Number(document.getElementById("amount").value);

    let sender = users.find(user => user.id === senderId);
    let receiver = users.find(user => user.id === receiverId);

    if(!sender || !receiver){
        alert("Invalid User ID");
        return;
    }

    if(amount <= 0){
        alert("Enter valid amount");
        return;
    }

    if(sender.balance < amount){
        alert("Insufficient Balance");
        return;
    }

    sender.balance -= amount;
    receiver.balance += amount;

    transactionCount++;

    document.getElementById("totalTransactions").innerText = transactionCount;

    let transactionList = document.getElementById("transactionList");

    transactionList.innerHTML += `
    <li>
    ${sender.name} sent ₹${amount} to ${receiver.name}
    </li>
    `;

    showUsers();

    document.getElementById("senderId").value = "";
    document.getElementById("receiverId").value = "";
    document.getElementById("amount").value = "";

}

/* Search Transaction */

function searchTransaction(){

    let input = document.getElementById("searchUser").value.toLowerCase();

    let items = document.querySelectorAll("#transactionList li");

    items.forEach(item => {

        if(item.innerText.toLowerCase().includes(input)){
            item.style.display = "block";
        }
        else{
            item.style.display = "none";
        }

    });

}