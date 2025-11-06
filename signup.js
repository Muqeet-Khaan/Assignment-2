function handleSignup(event) {
    event.preventDefault();
    var password = document.getElementById('passField').value;
    var confirm = document.getElementById('passConfirm').value;
    
    if (password !== confirm) {
        alert('Passwords do not match!');
        return;
    }
    
    alert('Account created successfully!');
}