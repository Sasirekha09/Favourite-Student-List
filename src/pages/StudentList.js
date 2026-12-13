
import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

function StudentList() {
  const { favourites, addFavourite } =
    useContext(StudentContext);

  const students = [
    { id: 1, name: "Arun Kumar", rollNo: "101" },
    { id: 2, name: "Priya Sharma", rollNo: "102" },
    { id: 3, name: "Rahul Raj", rollNo: "103" },
    { id: 4, name: "Sneha Patel", rollNo: "104" },
    { id: 5, name: "Vijay Kumar", rollNo: "105" }
  ];

  return (
    <div className="container">
      <h1>Student List</h1>
      <p>Select your favourite students.</p>

      <div className="student-list">
        {students.map((student) => {
          const isFavourite = favourites.some(
            (item) => item.id === student.id
          );

          return (
            <div className="student-card" key={student.id}>
              <h3>{student.name}</h3>

              <p>Roll Number: {student.rollNo}</p>

              <button
                onClick={() => addFavourite(student)}
                disabled={isFavourite}
                className={isFavourite ? "added" : ""}
              >
                {isFavourite
                  ? "Added to Favourite"
                  : "Add to Favourite"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default StudentList;
