// ---------------- Helper Functions (used on every page) ----------------

function getUsers(){
    const data = localStorage.getItem("users")
    if(data){
        return JSON.parse(data)
    }
    return []
}

function saveUsers(users){
    localStorage.setItem("users", JSON.stringify(users))
}

const currencySymbols = {
    INR: "₹",
    USD: "$",
    EUR: "€",
    GBP: "£",
    JPY: "¥"
}


// ---------------- Register Page (login.html) ----------------

const registerPage = document.querySelector("#register-page")

if(registerPage){

    const regUsername = document.querySelector("#reg-username")
    const regPassword = document.querySelector("#reg-password")
    const regBtn = document.querySelector("#create")

    regBtn.addEventListener("click", (e) => {
        e.preventDefault()

        const username = regUsername.value.trim()
        const password = regPassword.value.trim()

        if(username === "" || password === ""){
            alert("Please fill in both fields")
            return
        }

        const users = getUsers()
        const alreadyExist = users.find((u) => u.username === username)

        if(alreadyExist){
            alert("This username is already taken, try a different one")
            return
        }

        users.push({username: username, password: password})
        saveUsers(users)

        alert("Account created! Please login now.")
        window.location.href = "sign-up.html"
    })
}


// ---------------- Login Page (sign-up.html) ----------------

const loginPage = document.querySelector("#login-page")

if(loginPage){

    const loginUsername = document.querySelector("#login-username")
    const loginPassword = document.querySelector("#login-password")
    const loginBtn = document.querySelector("#create")

    loginBtn.addEventListener("click", (e) => {
        e.preventDefault()

        const username = loginUsername.value.trim()
        const password = loginPassword.value.trim()

        const users = getUsers()
        const found = users.find((u) => u.username === username && u.password === password)

        if(found){
            localStorage.setItem("currentUser", username)
            window.location.href = "index.html"
        }else{
            alert("Wrong username or password")
        }
    })
}


// ---------------- Dashboard Page (index.html) ----------------

const dashboardPage = document.querySelector("#dashboard")

if(dashboardPage){

    const curuser = localStorage.getItem("currentUser")

    if(!curuser){
        window.location.href = "sign-up.html"
    }else{

    const dashboard = document.querySelector("#dash")
    const setting = document.querySelector("#setting")
    const addt = document.querySelector(".add")
    const logout = document.querySelector(".log")
    const theme = document.querySelector(".toggle")
    const remo = document.querySelector(".reset")
    const settings = document.querySelector(".settings-view")
    const dashboards = document.querySelector("#dashboard")
    const addtform = document.querySelector(".add-transaction")
    const closet = document.querySelector(".close")
    const userNameShow = document.querySelector(".user")

    const typeSelect = document.querySelector("#type-transaction")
    const descInput = document.querySelector("#desc-input")
    const amountInput = document.querySelector("#amount-input")
    const dateInput = document.querySelector("#date-input")
    const categorySelect = document.querySelector("#category")
    const saveTransactionBtn = document.querySelector("#save-transaction-btn")

    const tbody = document.querySelector("#tbody")
    const searchInput = document.querySelector("#search-input")
    const filterSelect = document.querySelector("#transaction-filter")

    const balanceValue = document.querySelector("#balance-value")
    const incomeValue = document.querySelector("#income-value")
    const expenseValue = document.querySelector("#expense-value")
    const totalTransactionValue = document.querySelector("#total-transaction-value")

    const nameInput = document.querySelector("#name-input")
    const currencySelect = document.querySelector("#currency-select")
    const saveSettingsBtn = document.querySelector("#save-settings-btn")

    let currencySymbol = "₹"
    let cashFlowChart

    // ---------- Nav Switching ----------

    setting.addEventListener("click", () => {
       settings.style.display = "flex"
       dashboards.style.display = "none"
    })

    dashboard.addEventListener("click", () => {
        settings.style.display = "none"
        dashboards.style.display = "flex"
    })

    // ---------- Add Transaction Form ----------

    closet.addEventListener("click", () => {
        addtform.style.display = "none"
    })

    addt.addEventListener("click", () => {
       addtform.style.display = "flex" 
    })

    // ---------- Logout ----------

    logout.addEventListener("click", () => {
        localStorage.removeItem("currentUser")
        window.location.href = "sign-up.html"
    })

    // ---------- Transactions Storage ----------

    function getTransactions(){
        const data = localStorage.getItem("transactions_" + curuser)
        if(data){
            return JSON.parse(data)
        }
        return []
    }

    function saveTransactions(list){
        localStorage.setItem("transactions_" + curuser, JSON.stringify(list))
    }

    // ---------- Save New Transaction ----------

    saveTransactionBtn.addEventListener("click", () => {
        const type = typeSelect.value
        const description = descInput.value.trim()
        const amount = amountInput.value
        const date = dateInput.value
        const category = categorySelect.value

        if(description === "" || amount === "" || date === ""){
            alert("Please fill all the fields")
            return
        }

        if(Number(amount) <= 0){
            alert("Amount should be more than 0")
            return
        }

        const transactions = getTransactions()

        transactions.push({
            id: Date.now(),
            type: type,
            description: description,
            amount: amount,
            date: date,
            category: category
        })

        saveTransactions(transactions)

        descInput.value = ""
        amountInput.value = ""
        dateInput.value = ""

        addtform.style.display = "none"

        loadDashboard()
    })

    // ---------- Render Table ----------

    function renderTransactions(list){
        tbody.innerHTML = ""

        if(list.length === 0){
            tbody.innerHTML = "<tr><td colspan='5' style='text-align:center;padding:20px;color:grey'>No transactions yet</td></tr>"
            return
        }

        // show newest first
        const sorted = [...list].sort((a, b) => b.id - a.id)

        sorted.forEach((t) => {
            const sign = t.type === "Income" ? "+" : "-"
            const amtClass = t.type === "Income" ? "amt-income" : "amt-expense"

            const row = document.createElement("tr")
            row.innerHTML = "<td>" + t.date + "</td>" +
                "<td>" + t.description + "</td>" +
                "<td>" + t.category + "</td>" +
                "<td class='" + amtClass + "'>" + sign + " " + currencySymbol + Number(t.amount).toFixed(2) + "</td>" +
                "<td><i class='ri-delete-bin-line delete-btn' data-id='" + t.id + "'></i></td>"

            tbody.appendChild(row)
        })
    }

    tbody.addEventListener("click", (e) => {
        if(e.target.classList.contains("delete-btn")){
            const id = e.target.getAttribute("data-id")
            const ok = confirm("Delete this transaction?")
            if(ok){
                let transactions = getTransactions()
                transactions = transactions.filter((t) => t.id != id)
                saveTransactions(transactions)
                loadDashboard()
            }
        }
    })

    // ---------- Search & Filter ----------

    searchInput.addEventListener("input", () => {
        filterTransactions()
    })

    filterSelect.addEventListener("change", () => {
        filterTransactions()
    })

    function filterTransactions(){
        const transactions = getTransactions()
        const text = searchInput.value.toLowerCase()
        const type = filterSelect.value

        let filtered = transactions.filter((t) => t.description.toLowerCase().includes(text))

        if(type === "income"){
            filtered = filtered.filter((t) => t.type === "Income")
        }else if(type === "expense"){
            filtered = filtered.filter((t) => t.type === "Expense")
        }

        renderTransactions(filtered)
    }

    // ---------- Summary Cards ----------

    function updateSummary(){
        const transactions = getTransactions()
        let income = 0
        let expense = 0

        transactions.forEach((t) => {
            if(t.type === "Income"){
                income += Number(t.amount)
            }else{
                expense += Number(t.amount)
            }
        })

        const balance = income - expense

        balanceValue.textContent = balance.toFixed(2)
        incomeValue.textContent = income.toFixed(2)
        expenseValue.textContent = expense.toFixed(2)
        totalTransactionValue.textContent = transactions.length
    }

    // ---------- Chart ----------

    function renderChart(){
        const transactions = getTransactions()
        const months = []
        const incomeData = []
        const expenseData = []

        for(let i = 5; i >= 0; i--){
            const d = new Date()
            d.setMonth(d.getMonth() - i)
            months.push(d.toLocaleString("default", {month: "short"}))
            incomeData.push(0)
            expenseData.push(0)
        }

        transactions.forEach((t) => {
            const tDate = new Date(t.date)
            const now = new Date()
            const diff = (now.getFullYear() - tDate.getFullYear()) * 12 + (now.getMonth() - tDate.getMonth())

            if(diff >= 0 && diff < 6){
                const index = 5 - diff
                if(t.type === "Income"){
                    incomeData[index] += Number(t.amount)
                }else{
                    expenseData[index] += Number(t.amount)
                }
            }
        })

        if(cashFlowChart){
            cashFlowChart.destroy()
        }

        const ctx = document.querySelector("#cashFlowChart")

        cashFlowChart = new Chart(ctx, {
            type: "bar",
            data: {
                labels: months,
                datasets: [
                    {
                        label: "Income",
                        data: incomeData,
                        backgroundColor: "rgb(34,139,58)",
                        borderRadius: 5
                    },
                    {
                        label: "Expenses",
                        data: expenseData,
                        backgroundColor: "rgb(166,27,27)",
                        borderRadius: 5
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: "top",
                        align: "end"
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        })
    }

    // ---------- Dark Mode ----------

    theme.addEventListener("click", () => {
        theme.classList.toggle("active")

        if(theme.classList.contains("active")){
            document.body.classList.add("dark-mode")
            localStorage.setItem("darkMode", "yes")
        }else{
            document.body.classList.remove("dark-mode")
            localStorage.setItem("darkMode", "no")
        }
    })

    if(localStorage.getItem("darkMode") === "yes"){
        document.body.classList.add("dark-mode")
        theme.classList.add("active")
    }

    // ---------- Reset All Data ----------

    remo.addEventListener("click", () => {
        const ok = confirm("This will delete all your transactions permanently. Continue?")
        if(ok){
            saveTransactions([])
            loadDashboard()
        }
    })

    // ---------- Settings ----------

    function getProfile(){
        const data = localStorage.getItem("profile_" + curuser)
        if(data){
            return JSON.parse(data)
        }
        return {name: "", currency: "INR"}
    }

    saveSettingsBtn.addEventListener("click", () => {
        const profile = {
            name: nameInput.value.trim(),
            currency: currencySelect.value
        }

        localStorage.setItem("profile_" + curuser, JSON.stringify(profile))
        applyProfile()
        alert("Settings saved")
    })

    function applyProfile(){
        const profile = getProfile()
        currencySymbol = currencySymbols[profile.currency]

        document.querySelectorAll(".cur").forEach((el) => {
            el.textContent = currencySymbol
        })

        userNameShow.textContent = profile.name !== "" ? profile.name : curuser
        nameInput.value = profile.name
        currencySelect.value = profile.currency

        loadDashboard()
    }


    function loadDashboard(){
        updateSummary()
        renderTransactions(getTransactions())
        renderChart()
    }

    applyProfile()

    }
}
