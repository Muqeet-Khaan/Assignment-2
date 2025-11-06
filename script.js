function handleFormSubmit(event) {
    event.preventDefault();
    
    var name = document.getElementById('userName').value;
    var email = document.getElementById('userEmail').value;
    var message = document.getElementById('userMsg').value;
    
    alert('Details have been saved successfully!');
    
    document.getElementById('contactForm').reset();
}

