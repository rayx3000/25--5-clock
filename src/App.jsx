import { useEffect, useReducer } from 'react'
import './App.scss'
import Author from './components/Author/Author'
import Control from './components/Control/Control'
import Timer from './components/Timer/Timer'

const initialState = {
  breakLength: 5,
  sessionLength: 25,
  mode: 'Session',
  timeLeft: 25 * 60,
  isRunning: false,
}

function timerReducer(state, action) {
  switch (action.type) {
    case 'adjust-break': {
      const breakLength = Math.min(60, Math.max(1, state.breakLength + action.amount))
      return {
        ...state,
        breakLength,
        timeLeft: state.mode === 'Break' ? breakLength * 60 : state.timeLeft,
      }
    }
    case 'adjust-session': {
      const sessionLength = Math.min(60, Math.max(1, state.sessionLength + action.amount))
      return {
        ...state,
        sessionLength,
        timeLeft: state.mode === 'Session' ? sessionLength * 60 : state.timeLeft,
      }
    }
    case 'toggle-running':
      return { ...state, isRunning: !state.isRunning }
    case 'tick':
      if (!state.isRunning) return state
      if (state.timeLeft > 1) return { ...state, timeLeft: state.timeLeft - 1 }

      if (state.mode === 'Session') {
        return { ...state, mode: 'Break', timeLeft: state.breakLength * 60 }
      }
      return { ...state, mode: 'Session', timeLeft: state.sessionLength * 60 }
    case 'reset':
      return initialState
    default:
      return state
  }
}

function App() {
  const [timer, dispatch] = useReducer(timerReducer, initialState)

  useEffect(() => {
    if (!timer.isRunning) return undefined

    const intervalId = window.setInterval(() => dispatch({ type: 'tick' }), 1000)
    return () => window.clearInterval(intervalId)
  }, [timer.isRunning])

  return (
    <div className="app">
      <h1>25 + 5 Clock</h1>
      <Control
        breakLength={timer.breakLength}
        sessionLength={timer.sessionLength}
        onAdjustBreak={(amount) => dispatch({ type: 'adjust-break', amount })}
        onAdjustSession={(amount) => dispatch({ type: 'adjust-session', amount })}
      />
      <Timer
        mode={timer.mode}
        timeLeft={timer.timeLeft}
        isRunning={timer.isRunning}
        onToggleRunning={() => dispatch({ type: 'toggle-running' })}
        onReset={() => dispatch({ type: 'reset' })}
      />
      <Author />
    </div>
  )
}

export default App
