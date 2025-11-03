function  showcources(){
    fetch("http://localhost:8080/courses")
    .then((response)=>response.json())
    .then((courses)=>{
        const val=document.getElementById("courselist");
         
        courses.forEach(course => {
            var row= `<tr>
            <td>${course.courseId}</td>
            <td>${course.courseName}</td>
            <td>${course.trainner}</td>
            <td>${course.durationInWeek}</td>
            </tr>`;
            val.innerHTML+=row;
        });
    });
}