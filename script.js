let currentUser = null;

let users = JSON.parse(localStorage.getItem("users")) || [
    { id: 1, name: "Thrupthi", balance: 800 },
    { id: 2, name: "User2", balance: 700 }
];

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
let txnId = transactions.length + 1;

let chartInstance;


// Save
function saveData() {
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("transactions", JSON.stringify(transactions));
}


// Login
function login() {
    let id = parseInt(document.getElementById("loginId").value);

    let user = users.find(u => u.id === id);

    if (!user) {
        alert("❌ Invalid User ID");
        return;
    }

    currentUser = user;

    document.getElementById("loginSection").style.display = "none";
    document.getElementById("appSection").style.display = "block";

    document.getElementById("welcome").innerText = "👋 Welcome " + user.name;

    displayUsers();
    displayTransactions(user.id);
    showChart();
}


// Display users
function displayUsers() {
    let table = document.getElementById("usersTable");

    table.innerHTML = "<tr><th>ID</th><th>Name</th><th>Balance</th></tr>";

    users.forEach(u => {
        table.innerHTML += `
            <tr>
                <td>${u.id}</td>
                <td>${u.name}</td>
                <td>${u.balance}</td>
            </tr>
        `;
    });
}


// Display transactions
function displayTransactions(filterId = null) {
    let table = document.getElementById("transactionTable");

    table.innerHTML = `
        <tr>
            <th>ID</th><th>Sender</th><th>Receiver</th><th>Amount</th><th>Time</th>
        </tr>
    `;

    let filtered = transactions;

    if (filterId) {
        filtered = transactions.filter(t =>
            t.senderId === filterId || t.receiverId === filterId
        );
    }

    filtered.forEach(t => {
        table.innerHTML += `
            <tr>
                <td>${t.id}</td>
                <td>${t.sender}</td>
                <td>${t.receiver}</td>
                <td>${t.amount}</td>
                <td>${t.time}</td>
            </tr>
        `;
    });
}


// Transfer money
function transfer() {
    let receiverId = parseInt(document.getElementById("receiver").value);
    let amount = parseInt(document.getElementById("amount").value);

    let res = document.getElementById("result");

    if (!receiverId || !amount) {
        res.innerText = "⚠️ Fill all fields!";
        res.style.color = "red";
        return;
    }

    let sender = currentUser;
    let receiver = users.find(u => u.id === receiverId);

    if (!receiver || sender.id === receiver.id) {
        res.innerText = "❌ Invalid transfer!";
        res.style.color = "red";
        return;
    }

    if (sender.balance < amount) {
        res.innerText = "❌ Insufficient Balance!";
        res.style.color = "red";
        return;
    }

    sender.balance -= amount;
    receiver.balance += amount;

    transactions.push({
        id: txnId++,
        sender: sender.name,
        receiver: receiver.name,
        senderId: sender.id,
        receiverId: receiver.id,
        amount: amount,
        time: new Date().toLocaleString()
    });

    saveData();

    res.innerText = "✅ Transfer Successful!";
    res.style.color = "green";

    displayUsers();
    displayTransactions(currentUser.id);
    showChart();

    document.getElementById("receiver").value = "";
    document.getElementById("amount").value = "";
}


// Add user
function addUser() {
    let name = document.getElementById("newName").value;
    let balance = parseInt(document.getElementById("newBalance").value);

    if (!name || !balance) return;

    let newId = users.length + 1;

    users.push({ id: newId, name, balance });

    saveData();
    displayUsers();
}


// Filter
function filterTransactions() {
    let id = parseInt(document.getElementById("filterId").value);
    displayTransactions(id);
}


// Reset
function resetData() {
    localStorage.clear();
    location.reload();
}


// Chart
function showChart() {
    let ctx = document.getElementById("chart").getContext("2d");

    let labels = transactions.map(t => "Txn " + t.id);
    let data = transactions.map(t => t.amount);

    if (chartInstance) {
        chartInstance.destroy();
    }

    chartInstance = new Chart(ctx, {
        type: "bar",
        data: {
            labels: labels,
            datasets: [{
                label: "Transaction Amount",
                data: data
            }]
        }
    });
}
function logout() {
    location.reload();
}