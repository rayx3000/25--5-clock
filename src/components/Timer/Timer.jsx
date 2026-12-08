import React from 'react'
import './Timer.scss'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPause, faPlay, faRotate } from '@fortawesome/free-solid-svg-icons';

const Timer = () => {
  return (
    <div className="timer">
      <div className="time">
        <h3>Session Time</h3>
        <h1>25:00</h1>
      </div>
      <div className="timer-controls">
        <FontAwesomeIcon className="control-icon" icon={faPause} />
        <FontAwesomeIcon className="control-icon" icon={faPlay} />
        <FontAwesomeIcon className="control-icon" icon={faRotate} />
      </div>
    </div>
  )
}

export default Timer