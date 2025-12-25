
import './App.css'

function App() {

  return (
    <>
      <div className="container">
        <img src="/src/assets/pic.jpg" alt="profile image" className="image" />
        <h3 className="name">Jessica Randall</h3>
        <span className="location">London, United Kingdom</span>
        <blockquote className="bio"> "Front-end developer and UI/UX enthusiast"</blockquote>
        <button className="item-box">GitHub</button><button className="item-box">Frontend Mentor</button><button className="item-box">LinkedIn</button><button className="item-box">Instagram</button><button className="item-box">YouTube</button>
      </div>
    </>
  )
}

export default App
