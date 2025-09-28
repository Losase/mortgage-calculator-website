// collecting the variables from form
const fname = document.getElementById("name");
const email = document.getElementById("email");
const text = document.getElementById("message");
const nameerror = document.getElementById("nameerror");
const texterror = document.getElementById("texterror");
const emailerror = document.getElementById("emailerror");
const submit = document.getElementById("submittext")

function validation(event){
    //checks that the user has filled out the correct information

    //checks for full name
    event.preventDefault()
    if (fname.value <= 0){
        nameerror.innerHTML = "Please insert write your full name here"
    }

    //checks for appropiate email
    if (email.value <= 0 && email.value.includes("@gmail.com")){
        emailerror.innerHTML = "Please insert write an appropiate email here"
    }

    //checks that the text area has text in it 
    if (text.value <= 5){
        texterror.innerHTML = "Please insert write more than 5 characters here"
    }

    //if the user submits the form correctly message will display
    else{
        submit.innerHTML = "Thank you for your submission"
    }
}
