function login(){
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    // Default admin login
    if(user === "admin" && pass === "1234"){
        localStorage.setItem("loggedIn", "true");
        window.location.href = "index.html";
    } else {
        alert("Invalid Login");
    }
}
