import { useParams, Link } from "react-router-dom";
import students from "../data";

function Content() {
  const { id } = useParams();

  const student = students.find(
    (s) => s.id === Number(id)
  );

  if (!student) {
    return <h2>Student Not Found</h2>;
  }

  return (
    <div>
      <h1>{student.name}</h1>

      <p>Age: {student.age}</p>
      <p>Course: {student.course}</p>
      <p>Gender: {student.gender}</p>
      <p>Email: {student.email}</p>
      <p>College: {student.college}</p>
      <p>About: {student.about}</p>

      <Link to="/">
        Back
      </Link>
    </div>
  );
}

export default Content;