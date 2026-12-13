
import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

function FavouriteStudents() {
  const { favourites, removeFavourite } =
    useContext(StudentContext);

  return (
    <div className="container">
      <h1>Favourite Students</h1>

      {favourites.length === 0 ? (
        <h3 className="empty-message">
          No favourite students added yet.
        </h3>
      ) : (
        <div className="student-list">
          {favourites.map((student) => (
            <div className="student-card" key={student.id}>
              <h3>{student.name}</h3>

              <p>Roll Number: {student.rollNo}</p>

              <button
                className="remove-btn"
                onClick={() => removeFavourite(student.id)}
              >
                Remove Favourite
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FavouriteStudents;
