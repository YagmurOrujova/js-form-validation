const form = document.querySelector("form")
const username = document.querySelector(".username")
const email = document.querySelector(".email")
const password = document.querySelector(".password")
const age = document.querySelector(".age")
const country = document.querySelector(".country")


form.addEventListener("submit", (e) => {
    e.preventDefault();
    if(!username.value.trim()){
        alert("All fields must be filled in!");
        return;
    }

    if(!email.value.trim()){
        alert("All fields must be filled in!");
        return;
    }
    
    if(!password.value.trim()){
        alert("All fields must be filled in!");
        return;
    }
    if(password.value.trim().length < 8){
        alert("Password must be at least 8 characters!")
        return;
    }

    if(!age.value.trim()){
        alert("All fields must be filled in!");
        return;
    }

    if(!country.value){
        alert("Alll fields must be filled in!");
        return;
    }
    
    const gender = document.querySelector("input[name=gender]:checked")
    if(!gender){
        alert("All fields must be filled in!");
        return;
    }

    const hobbies = document.querySelectorAll("input[name=hobbies]:checked")
    if(hobbies.length === 0){
        alert("All fields must be filled in!");
        return;
    }

    const obj = {
        username : username.value.trim(),
        email: email.value.trim(),
        password: password.value.trim(),
        age: age.value.trim(),
        country: country.value.trim(),
        gender: gender.value.trim(),
        hobbies: Array.from(hobbies).map(h => h.value)

    }

    console.log(obj);

    form.reset();
})