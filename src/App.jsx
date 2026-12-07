import './App.scss'
import Author from './components/Author/Author'
import Control from './components/Control/Control'
import Timer from './components/Timer/Timer'

function App() {

  return (
    <div className="app">
      <h1>25 + 5 Clock</h1>
      <Control />
      <Timer />
      <Author />
    </div>
  )
}

export default App
