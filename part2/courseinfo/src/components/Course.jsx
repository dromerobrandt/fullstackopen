const Header = ({ course }) => <h3>{course}</h3>

const Part = ({ part }) => <p>{part.name} {part.exercises}</p>

const Total = ({ total }) => <b>total of {total} exercises</b>

const Content = ({ parts }) => {
  return (
    <div>
      {parts.map(part =>
        <Part key={part.id} part={part}/>
      )}
    </div>
  )
}

const Course = ({ course }) => {
  console.log('works')
  return (
    <div>
      <Header course={course.name} />
      <Content parts={course.parts} />
      <Total total={course.parts.reduce((acc, part) => acc + part.exercises, 0)}/>
    </div>
  )
}

export default Course