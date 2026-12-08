import React from 'react'
import './Control.scss'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUp, faArrowDown } from '@fortawesome/free-solid-svg-icons';

const Control = () => {
  return (
    <div className="control">
        <div className="control-item">
            <h3>Break Length</h3>
            <div className="control-item-status">
              <FontAwesomeIcon className="control-item-icon" icon={faArrowUp} />
              <h2>5</h2>
              <FontAwesomeIcon className="control-item-icon" icon={faArrowDown} />
            </div>
        </div>
        <div className="control-item">
          <h3>Session Length</h3>
          <div className="control-item-status">
            <FontAwesomeIcon className="control-item-icon" icon={faArrowUp} />
            <h2>25</h2>
            <FontAwesomeIcon className="control-item-icon" icon={faArrowDown} />
          </div>
        </div>
    </div>
  )
}

export default Control