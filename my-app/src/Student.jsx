
function Student(props) {
  return (
    <div className="student">
      <h2>Name : {props.name}</h2>
      <p>Details: {props.details}</p>
      <p>Student: {props.isStudent ? "Yes" : "No"}</p>
    </div>
  );
}

Student.propTypes = {
  name: propTypes.string.isRequired,
  details: propTypes.string.isRequired,
  isStudent: propTypes.bool
}

export default Student;