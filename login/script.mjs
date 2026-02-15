let currentUser_string = localStorage.getItem("currentUser")
let currentUser = JSON.parse(currentUser_string)

if(currentUser){
    window.location.href = "../posting/index.html"
}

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



document.querySelector("form").addEventListener("submit" , (e)=>{
    e.preventDefault()

    let email = document.querySelector("#email").value
    let password = document.querySelector("#password").value

     if(!email){
        alert("enter email...")
    }

     if(!email.includes("@")){
        alert("enter correct email...")
    }

    if(!password){
        alert("enter password...")
    }

    let string_data = localStorage.getItem("user")
    let all_user = JSON.parse(string_data) || []

    let exiting_user = all_user.find((user)=>{
        return user.email.toLowerCase() === email.toLowerCase()
    })

    if(!exiting_user){
        alert("Incoorect Email and Password")
        return
    }

    if(exiting_user.password !== password){
        alert("Incoorect Password...")
        return
    }

    localStorage.setItem("currentUser", JSON.stringify(exiting_user))
    window.location.href = "../posting/index.html"
})