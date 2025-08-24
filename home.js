
const validPinNumber = 4243;
const couponCode = 1111;

const getInputValue = (id) => {
    return document.getElementById(id).value
}

const getInputText = (id) => {
    return document.getElementById(id).innerText
}

const activeButton = (id) => {
    const buttons = document.getElementsByClassName("buttons")

    
    for(const btn of buttons){
        btn.classList.remove("border-[#0874f2]","bg-[#0874f20d]")
        btn.classList.add("border-gray-300")
    }

    document.getElementById(id).classList.remove("border-gray-300")
    document.getElementById(id).classList.add("border-[#0874f2]","bg-[#0874f20d]")
}


// add money 
document.getElementById('add-money-btn').addEventListener('click', function(e) {
    e.preventDefault()

    const accountNumber = getInputValue('bank-account-number')
    const pinNumber = parseInt(getInputValue('add-pin-number'))
    const availableBalance = parseInt(getInputText('balance'))
    const addMoney = parseInt(getInputValue('add-money-input'))

    // const accountNumber = document.getElementById('bank-account-number').value
    // const pinNumber = parseInt(document.getElementById('add-pin-number').value)
    // const availableBalance = parseInt(document.getElementById('balance').innerText)
    // const addMoney = parseInt(document.getElementById('add-money-input').value)

    if(accountNumber.length < 11) {
        alert('Invalid Account Number')
        return
    }

    if(validPinNumber !== pinNumber) {
        alert('Invalid Pin')
        return
    }


    const totalNewBalance = availableBalance + addMoney
    document.getElementById('balance').innerText = totalNewBalance

    alert('Money Added Successfully')
})

// withdrawal money
document.getElementById('cash-out-btn').addEventListener('click', function(e) {
    e.preventDefault()

    const accountNumber = getInputValue('agent-number')
    const pinNumber = parseInt(getInputValue('withdraw-pin-number'))
    const availableBalance = parseInt(getInputText('balance'))
    const withdrawMoney = parseInt(getInputValue('withdraw-money-input'))

    // const accountNumber = document.getElementById('agent-number').value
    // const pinNumber = parseInt(document.getElementById('withdraw-pin-number').value)
    // const availableBalance = parseInt(document.getElementById('balance').innerText)
    // const withdrawMoney = parseInt(document.getElementById('withdraw-money-input').value)

    if(accountNumber.length < 11) {
        alert('Invalid Account Number')
        return
    }

    if(validPinNumber !== pinNumber) {
        alert('Invalid Pin')
        return
    }

    const totalNewBalance = availableBalance - withdrawMoney
    document.getElementById('balance').innerText = totalNewBalance

    alert('Withdrawal Successful')
})

// transfer money
document.getElementById('send-money-btn').addEventListener('click', function(e) {
    e.preventDefault()

    const accountNumber = parseInt(getInputValue('user-number'))
    const pinNumber = parseInt(getInputValue('transfer-pin-number'))
    const availableBalance = parseInt(getInputText('balance'))
    const sendMoney = parseInt(getInputValue('transfer-money-input'))

    // const accountNumber = parseInt(document.getElementById('user-number').value)
    // const pinNumber = parseInt(document.getElementById('transfer-pin-number').value)
    // const availableBalance = parseInt(document.getElementById('balance').innerText)
    // const sendMoney = parseInt(document.getElementById('transfer-money-input').value)

    if(accountNumber.length < 11) {
        alert('Invalid Account Number')
        return
    }

    if(validPinNumber !== pinNumber ) {
        alert('Invalid Pin')
        return
    }

    const totalNewBalance = availableBalance - sendMoney
    document.getElementById('balance').innerText = totalNewBalance

    alert('Money Transfer Successful')
})

// get bonus
document.getElementById('get-bonus-btn').addEventListener('click', function(e) {
    e.preventDefault()

    const availableBalance = parseInt(getInputText('balance'))
    const getBonusInput = parseInt(getInputValue('coupon-number'))
    const getBonusAmount = 5000;

    if(couponCode !== getBonusInput ) {
        alert('Invalid Coupon Code')
        return
    }

    const totalNewBalance = availableBalance + getBonusAmount
    document.getElementById('balance').innerText = totalNewBalance

    alert('Bonus Added')
})

// pay bill
document.getElementById('pay-bill-btn').addEventListener('click', function(e) {
    e.preventDefault()

    const accountNumber = getInputValue('account-number')
    const pinNumber = parseInt(getInputValue('paybill-pin-number'))
    const availableBalance = parseInt(getInputText('balance'))
    const payMoney = parseInt(getInputValue('pay-money-input'))

    if(accountNumber.length < 11) {
        alert('Invalid Account Number')
        return
    }

    if(validPinNumber !== pinNumber) {
        alert('Invalid Pin')
        return
    }


    const totalNewBalance = availableBalance - payMoney
    document.getElementById('balance').innerText = totalNewBalance

    alert('Bill Pay Successful')
})



// toggleing feature
const handleToggle = (id) => {
    const forms = document.getElementsByClassName('form')

    for (const form of forms) {
        form.style.display = "none"
    }

    document.getElementById(id).style.display = "block"
}

document.getElementById('add-money-section').addEventListener('click', function() {
    handleToggle('add-money-form')
    activeButton('add-money-section')
    
})

document.getElementById('cash-out-section').addEventListener('click', function() {
    handleToggle('cash-out-form')
    activeButton('cash-out-section')
})

document.getElementById('transfer-money-section').addEventListener('click', function() {
    handleToggle('transfer-money-form')
    activeButton('transfer-money-section')
})

document.getElementById('get-bonus-section').addEventListener('click', function() {
    handleToggle('get-bonus-form')
    activeButton('get-bonus-section')
})

document.getElementById('pay-bill-section').addEventListener('click', function() {
    handleToggle('pay-bill-form')
    activeButton('pay-bill-section')
})


// another way: =>
// document.getElementById('add-money-section').addEventListener('click', function() {
//     document.getElementById('add-money-form').style.display = 'block'
//     document.getElementById('cash-out-form').style.display = 'none'
//     document.getElementById('transfer-money-form').style.display = 'none'
// })

// document.getElementById('cash-out-section').addEventListener('click', function() {
//     document.getElementById('add-money-form').style.display = 'none'
//     document.getElementById('cash-out-form').style.display = 'block'
//     document.getElementById('transfer-money-form').style.display = 'none'
// })

// document.getElementById('transfer-money-section').addEventListener('click', function() {
//     document.getElementById('add-money-form').style.display = 'none'
//     document.getElementById('cash-out-form').style.display = 'none'
//     document.getElementById('transfer-money-form').style.display = 'block'
// })