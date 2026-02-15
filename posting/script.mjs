let currentUser_string = localStorage.getItem("currentUser")
let currentUser = JSON.parse(currentUser_string)
if (!currentUser) {
    window.location.href = "../login/index.html"
} else {
    document.querySelector("#userEmail").innerHTML = currentUser.email
}

function logout() {
    localStorage.removeItem("currentUser")
    window.location.href = "../login/index.html"
}

let editIndex = null

document.querySelector("form").addEventListener("submit", ((e) => {

    e.preventDefault()

    let title = document.getElementById("title").value;
    let desc = document.getElementById("desc").value;

    if (!title || !desc) {
        alert("Enter Required...")
    }

    if (!title) {
        alert("Enter Title...")
    }

    if (!desc) {
        alert("Enter Description...")
    }

    let all_post_string = localStorage.getItem("post")
    let all_post = JSON.parse(all_post_string) || []

    if (editIndex !== null) {
        all_post[editIndex].title = title
        all_post[editIndex].desc = desc
        localStorage.setItem("post", JSON.stringify(all_post))
        editIndex = null;
        alert("Updated Post")
    } else {
        let newpost = {
            title: title,
            desc: desc,
            time: new Date().getTime(),
            like_post: [],
            createBY: currentUser.email
        }

        all_post.unshift(newpost)
        localStorage.setItem("post", JSON.stringify(all_post))
        alert("created post")

    }

    e.target.reset();
    get_post();
}))

function PostDelete(index) {

    let all_post_string = localStorage.getItem("post");
    let all_post = JSON.parse(all_post_string) || [];

    let confirmDelete = confirm("Are You Confirm Delete?");

    if (confirmDelete) {
        all_post.splice(index, 1);

        localStorage.setItem("post", JSON.stringify(all_post));

        get_post();
    }
}

function PostEdit(index) {

    let all_post = JSON.parse(localStorage.getItem("post")) || [];

    let postToEdit = all_post[index];

    let newTitle = prompt("Edit Title:", postToEdit.title);
    let newDesc = prompt("Edit Description:", postToEdit.desc);

    if (newTitle !== null && newDesc !== null) {
        if (newTitle.trim() !== "" && newDesc.trim() !== "") {

            all_post[index].title = newTitle;
            all_post[index].desc = newDesc;
            all_post[index].time = new Date();

            localStorage.setItem("post", JSON.stringify(all_post));
            get_post();

            alert("Post updated!");
        } else {
            alert("Title aur Description khali nahi ho sakte!");
        }
    }
}

function postLike(index) {
    let all_post_string = localStorage.getItem("post");
    let all_post = JSON.parse(all_post_string) || [];

    let currentPost = all_post[index];

    if (!Array.isArray(currentPost.like_post)) {
        currentPost.like_post = [];
    }

    let userLiked = currentPost.like_post.includes(currentUser.email);

    if (userLiked) {
        currentPost.like_post = currentPost.like_post.filter(email => {
            return email !== currentUser.email;
        });

    } else {
        currentPost.like_post.unshift(currentUser.email);
    }

    all_post[index] = currentPost;
    localStorage.setItem("post", JSON.stringify(all_post));

    console.log("like post", index);

    get_post();
}


function get_post() {

    let all_post_string = localStorage.getItem("post");
    let all_post = JSON.parse(all_post_string) || [];

    let get_output = document.querySelector("#posts");
    get_output.innerHTML = "";

    all_post.forEach((post, index) => {

        if (!Array.isArray(post.like_post)) {
            post.like_post = [];
        }

        let userLiked = post.like_post.includes(currentUser.email);

        get_output.innerHTML += `
        <div class="single-post">
            <h1>${post.title}</h1>
            <h4><i class="bi bi-envelope"></i> ${post.createBY}</h4>
            <p>${post.desc}</p>
            <h3>${moment(post.time).fromNow()}</h3>
        </div>

        <div class="post-btns">

        ${post.createBY === currentUser.email ?
        `
        <button id="Like" class="${userLiked ? "liked-post" : "unliked-post"}" onclick="postLike(${index})">
            <i class="bi bi-hand-thumbs-up"></i>
            Like (${post.like_post.length})
        </button>

        <button onclick="PostDelete(${index})">
            <i class="bi bi-trash"></i> 
            Delete
        </button>

        <button onclick="PostEdit(${index})">
            <i class="bi bi-pencil"></i>
            Edit
        </button>
        `
        :
        `
        <button id="Like" class="${userLiked ? "liked-post" : "unliked-post"}" onclick="postLike(${index})">
            <i class="bi bi-hand-thumbs-up"></i>
            Like (${post.like_post.length})
        </button>
        <hr>
        `
        }

        </div>
        `;
    });
}


get_post();
