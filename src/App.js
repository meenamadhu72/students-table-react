import { useState, useEffect } from "react";
import StudentForm from "./component/StudentForm";
import StudentTable from "./component/StudentTable";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function App() {

const [students,setStudents] = useState([]);
const [editIndex,setEditIndex] = useState(null);
const [editStudent,setEditStudent] = useState(null);

const [loading,setLoading] = useState(true);

useEffect(()=>{
setTimeout(()=>{
setLoading(false);
},1500)
},[]);

const addStudent = (student)=>{

if(editIndex !== null){

const updated = [...students];
updated[editIndex] = student;

setStudents(updated);
setEditIndex(null);
setEditStudent(null);

}else{

setStudents([...students,student]);

}

};

const deleteStudent = (index)=>{

const confirmDelete = window.confirm("Are you sure to delete?");

if(confirmDelete){
const newList = students.filter((s,i)=>i!==index);
setStudents(newList);
}

};
const downloadExcel = () => {

const worksheet = XLSX.utils.json_to_sheet(students);
const workbook = XLSX.utils.book_new();

XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

const excelBuffer = XLSX.write(workbook,{
bookType:"xlsx",
type:"array"
});

const data = new Blob([excelBuffer],{
type:"application/octet-stream"
});

saveAs(data,"students.xlsx");

};

const editStudentData = (student,index)=>{
setEditStudent(student);
setEditIndex(index);
};

return(

<div>

<h2>Students Table</h2>

<button onClick={downloadExcel}>
Download Excel
</button>

<StudentForm
addStudent={addStudent}
editStudent={editStudent}
/>

{loading ? (

<p>Loading...</p>

) : (

<StudentTable
students={students}
deleteStudent={deleteStudent}
editStudentData={editStudentData}
/>

)}

</div>

);

}

export default App;