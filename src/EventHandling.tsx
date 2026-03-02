import React, {useState} from "react";
import "./EventHandling.css"
export default function eventhandling() {
    const [studentlist, setStudentlist] = useState<any[]>([])
    const [student, setStudent] = useState({
        name: "",
        course: "",
        address: "",
        gender: "",
    });

    const handlingInputChange = (e: React.SyntheticEvent<HTMLInputElement>) => {
        const target = e.currentTarget;
        const {name, value} = target;

        setStudent((prev) =>({
            ...prev,
            [name]:value
        }));
    }

    const handlingButton = (e:React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();

        alert("Student successfuly enrolled...");

        setStudentlist((list) => [...list, student])
        setStudent({name:"", course:"", address: "", gender: ""})
    }

    return(
        <div className="container">
            <form onSubmit={handlingButton}>
                <table>
                    <tr>
                        <td>
                            <input type="text"
                            name = "name"
                            placeholder="Student Name"
                            value = {student.name}
                            onChange={handlingInputChange}/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type="text"
                            name = "course"
                            placeholder="Student Course"
                            value = {student.course}
                            onChange={handlingInputChange}/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type="text"
                            name = "address"
                            placeholder="Student Address"
                            value = {student.address}
                            onChange={handlingInputChange}/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type="text"
                            name = "gender"
                            placeholder="Student Gender"
                            value = {student.gender}
                            onChange={handlingInputChange}/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <button>Enroll Student</button>
                        </td>
                    </tr>
                </table>
            </form>

            <h3>List of Enrolled Students</h3>
            <table>
                <tr>
                    <th>Student Name</th>
                    <th>Course</th>
                    <th>Address</th>
                    <th>Gender</th>
                </tr>
                {studentlist.map((stud, index)=>(
                    <tr key={index}>
                        <td>{stud.name}</td>
                        <td>{stud.course}</td>
                        <td>{stud.address}</td>
                        <td>{stud.gender}</td>
                    </tr>
                ))}
            </table>
        </div>
    )
}