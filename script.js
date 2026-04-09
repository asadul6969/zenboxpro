// Loader + Load posts (FIXED)
window.onload = function() {
  // Loader hide
  setTimeout(()=>{
    document.getElementById("loader").style.display = "none";
  }, 1500);

  // Load saved posts
  document.getElementById("posts").innerHTML =
    localStorage.getItem("posts") || "";
};

// Login system
function login(){
  let pass = document.getElementById("pass").value;

  if(pass === "1234"){
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("main").style.display = "block";
  } else {
    alert("Wrong Password!");
  }
}

// Section switch
function showSection(id){
  document.querySelectorAll(".section").forEach(s=>{
    s.style.display = "none";
  });
  document.getElementById(id).style.display = "block";
}

// Add post
function addPost(){
  let t = document.getElementById("title").value;
  let c = document.getElementById("content").value;

  if(t === "" || c === ""){
    alert("Fill all fields!");
    return;
  }

  let html = `
  <div class="post">
    <h3>${t}</h3>
    <p>${c}</p>
  </div>`;

  document.getElementById("posts").innerHTML += html;

  // Save
  localStorage.setItem(
    "posts",
    document.getElementById("posts").innerHTML
  );

  // Clear input
  document.getElementById("title").value = "";
  document.getElementById("content").value = "";
}