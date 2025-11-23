let course = [
    "full stack development",
    "data science",
    "cyber security",   
    "cloud computing",
    "artificial intelligence",
    "machine learning",
    "blockchain technology",
    "internet of things",
    "devops engineering",
    "mobile app development",
];

function CourseList2() {
    return (
        <div>
            <ul className="list-group">
                {course.map((course) => (
                    <li className="list-group-item">{course}</li>
                ))}
            </ul>
        </div>
    );
}