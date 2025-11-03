function  showenroll(){
    fetch("http://localhost:8080/courses/enrolled")
    .then((response)=>response.json())
    .then((courses)=>{
        const val=document.getElementById("endrolllist");
         
        courses.forEach(course => {
            var row= `<tr>
            <td>${course.id}</td>
            <td>${course.name}</td>
            <td>${course.email}</td>
            <td>${course.courseName}</td>
            </tr>`;
            val.innerHTML+=row;
        });
    });
}