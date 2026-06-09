import Card from "./components/Card";
import "./App.css";

const courses = [
  {
    title: "#100Devs",
    description: "30 week course that brings me from zero to job ready developer. I like how they teach networking alongside coding.",
    link: "https://100devs.org/about"
  },
  {
    title: "Fundamental Coding Interview Prep with Python",
    description: "Focuses on using python to prepare for technical interviews with algorithms, data structures and proble-solving strategies.",
    link: "https://codesignal.com/learn/paths/fundamental-coding-interview-preparation-with-python"
  },
  {
    title: "Front-End Engineering with React",
    description: "Beginner to master for React Engineering.",
    link: "https://codesignal.com/learn/paths/front-end-engineering-with-react"
  },
  {
    title: "JavaScript Certification",
    description: "Teaches core Javascript programming conecepts.",
    link: "https://www.freecodecamp.org/learn/javascript-v9/"
  },
  {
    title: "Git Version Control for Beginners",
    description: "Learning to manage Git from beginner essential tools to advanced features for effective version control.",
    link: "https://codesignal.com/learn/paths/git-version-control-for-beginners"
  },
  {
    title: "Supercommunicators - Have Conversations that Matter",
    description: "Teaches how to foster meaningful connections using techniques for forming meaningful conversations",
    link: "https://codesignal.com/learn/paths/supercommunicators-have-conversations-that-matter"
  },
  {
    title: "Python Certification",
    description: "Teaches fundamentals of python programming.",
    link: "https://www.freecodecamp.org/learn/python-v9/"
  },
  {
    title: "Pathway: Technical Interview Prep",
    description: "Builds confidence during technical interviews by teaching how to solve complex algorithms and communicate technical ideas effectively.",
    link: "https://www.codepath.org/courses/tech-interview-prep"
  },
  {
    title: "Introduction to TypeScript for Beginners",
    description: "Learn typescript, the fastest growing programming language.",
    link: "https://codesignal.com/learn/paths/introduction-to-typescript-for-beginners"
  },
  {
    title: "How to Win Friends & Influence People in Practice",
    description: "Teaches mastery of building authentic relationships, effective communication, influence, and conflict resolution. Essential for being anyones manager.",
    link: "https://codesignal.com/learn/paths/how-to-win-friends-influence-people-in-practice"
  },
  {
    title: "GitHub Foundations Part 1 of 2",
    description: "Beginner friendly journey on the fundamentals of Github",
    link: "https://learn.github.com/courses/gitHubFoundationsPart1of2"
  }
]

function App() { // a component is a function that returns a UI
  return (
    <div>
      <h1>My Course To-Do List</h1>
      <h3>These courses are all free. 10/11 of them provide a free certificate upon completion.</h3>
      
      <div className="card-container">
        {courses.map((course, index) => ( // loops through every item (course) in the courses array and prints each card
          <Card
            key={index}
            title={course.title}
            description={course.description}
            link={course.link}
          />
        ))}

      </div>
    
        
    </div>
  );
}

export default App;