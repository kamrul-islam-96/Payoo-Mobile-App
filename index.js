document.getElementById('login-btn').addEventListener('click', function(e) {
    e.preventDefault()
    
    const mobileNumber = 1774377254;
    const pinNumber = 4243;

    const mobileNumberValue = document.getElementById('mobile-number').value
    const mobileNumberConverted = parseInt(mobileNumberValue)

    const pinNumberValue = document.getElementById('pin-number').value
    const pinNumberValueConverted = parseInt(pinNumberValue)

    if(mobileNumber === mobileNumberConverted && pinNumber === pinNumberValueConverted) {
        window.location.href = './home.html'
        return;
    } else {
        alert('Please Provide a Valid Info')
    }
})