import { Link } from "react-router-dom";
import students from "../data";

function Home() {
  return (
    <div>
      <h1>Student Profiles</h1>

      {students.map((student) => (
        <div key={student.id}>
          <h3>{student.name}</h3>
          <p>{student.course}</p>

          <Link to={`/topic/${student.id}`}>
            View Details
          </Link>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default Home;