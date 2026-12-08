import './Timer.scss'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPause, faPlay, faRotate } from '@fortawesome/free-solid-svg-icons';

const Timer = ({ mode, timeLeft, isRunning, onToggleRunning, onReset }) => {
  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`

  const handleIconKeyDown = (event, callback) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      callback()
    }
  }

  return (
    <div className="timer">
      <div className="time">
        <h3>{mode} Time</h3>
        <h1>{formattedTime}</h1>
      </div>
      <div className="timer-controls">
        <FontAwesomeIcon
          className="control-icon"
          icon={isRunning ? faPause : faPlay}
          role="button"
          tabIndex={0}
          aria-label={isRunning ? 'Pause timer' : 'Start timer'}
          onClick={onToggleRunning}
          onKeyDown={(event) => handleIconKeyDown(event, onToggleRunning)}
        />
        <FontAwesomeIcon
          className="control-icon"
          icon={faRotate}
          role="button"
          tabIndex={0}
          aria-label="Reset timer"
          onClick={onReset}
          onKeyDown={(event) => handleIconKeyDown(event, onReset)}
        />
      </div>
    </div>
  )
}

export default Timer
