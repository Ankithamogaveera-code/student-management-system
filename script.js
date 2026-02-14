if(localStorage.getItem("loggedIn") !== "true"){
    window.location.href = "login.html";
}
let students = JSON.parse(localStorage.getItem("students")) || [];

function displayStudents(){
    let table = document.getElementById("studentTable");
    table.innerHTML = "";

    students.forEach((student, index)=>{
        table.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.roll}</td>
                <td>${student.course}</td>
                <td><button onclick="deleteStudent(${index})">Delete</button></td>
            </tr>
        `;
    });

    localStorage.setItem("students", JSON.stringify(students));
}

function addStudent(){
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let course = document.getElementById("course").value;

    if(name=="" || roll=="" || course==""){
        alert("Please fill all fields");
        return;
    }

    students.push({name, roll, course});
    displayStudents();

    document.getElementById("name").value="";
    document.getElementById("roll").value="";
    document.getElementById("course").value="";
}

function deleteStudent(index){
    students.splice(index,1);
    displayStudents();
}

displayStudents();
function logout(){
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
}

