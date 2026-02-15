const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;

toggleBtn.addEventListener('click', () => {
    if (body.getAttribute('data-theme') === 'dark') {
        body.removeAttribute('data-theme');
        toggleBtn.innerText = "Switch to Dark Mode";
    } else {
        body.setAttribute('data-theme', 'dark');
        toggleBtn.innerText = "Switch to Light Mode";
    }
});

let currentUser_string = localStorage.getItem("currentUser")
let currentUser = JSON.parse(currentUser_string)

if(currentUser){
    window.location.href = "../posting/index.html"
}


document.querySelector("form").addEventListener("submit" , (e)=>{
    e.preventDefault()

    let username = document.querySelector("#Username").value
    let email = document.querySelector("#email").value
    let password = document.querySelector("#password").value
    let pass_confirm = document.querySelector("#pass_confirm").value

     if(!email || !username || !password || !pass_confirm){
        alert("Sign up...")
    }

     if(!email){
        alert("enter email...")
    }

     if(!email.includes("@")){
        alert("enter correct email...")
    }

    if(!password){
        alert("enter password...")
    }

    if(!username){
        alert("enter username...")
    }

    if(password !== pass_confirm){
        alert("Enter same password to confirm password...")
    }

    let all_user_string = localStorage.getItem("user")
    let all_user = JSON.parse(all_user_string) || []

    let exiting_user = all_user.find((user)=>{
     return user.email.toLowerCase() === email.toLowerCase() 
    })

    if(exiting_user){
        alert("Email Already Taken")
        return
    }

    let new_user = {
        user: username.toLowerCase(),
        email: email.toLowerCase(),
        password: password.toLowerCase(),
    }

    let updated_user = [new_user, ...all_user]

    localStorage.setItem("user" , JSON.stringify(updated_user))

    window.location.href = "../login/index.html"
})