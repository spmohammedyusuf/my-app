type Course = {
  id: number;
  title: string;
  price: number;
  duration: string;
};

const courses: Course[] = [
  { id: 1, title: "Full Stack Development", price: 499, duration: "12 weeks" },
  { id: 2, title: "Data Science", price: 599, duration: "14 weeks" },
  { id: 3, title: "Cyber Security", price: 449, duration: "10 weeks" },
  { id: 4, title: "Cloud Computing", price: 549, duration: "11 weeks" },
  { id: 5, title: "Artificial Intelligence", price: 699, duration: "16 weeks" },
  { id: 6, title: "Machine Learning", price: 649, duration: "13 weeks" },
];

function CourseList3() {
  return (
    <div>
      <h1>course List</h1>
      <ul>
        {courses.map((course) => (
          <li className="list-group-item">
            <h2>{course.title}</h2>
            <p>duration : {course.duration} </p>
            <p>price : {course.price}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default CourseList3;
