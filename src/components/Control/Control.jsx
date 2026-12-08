import './Control.scss'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUp, faArrowDown } from '@fortawesome/free-solid-svg-icons';

const Control = ({ breakLength, sessionLength, onAdjustBreak, onAdjustSession }) => {
  const handleIconKeyDown = (event, callback) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      callback()
    }
  }

  return (
    <div className="control">
        <div className="control-item">
            <h3>Break Length</h3>
            <div className="control-item-status">
              <FontAwesomeIcon
                className="control-item-icon"
                icon={faArrowUp}
                role="button"
                tabIndex={0}
                aria-label="Increase break length"
                onClick={() => onAdjustBreak(1)}
                onKeyDown={(event) => handleIconKeyDown(event, () => onAdjustBreak(1))}
              />
              <h2>{breakLength}</h2>
              <FontAwesomeIcon
                className="control-item-icon"
                icon={faArrowDown}
                role="button"
                tabIndex={0}
                aria-label="Decrease break length"
                onClick={() => onAdjustBreak(-1)}
                onKeyDown={(event) => handleIconKeyDown(event, () => onAdjustBreak(-1))}
              />
            </div>
        </div>
        <div className="control-item">
          <h3>Session Length</h3>
          <div className="control-item-status">
            <FontAwesomeIcon
              className="control-item-icon"
              icon={faArrowUp}
              role="button"
              tabIndex={0}
              aria-label="Increase session length"
              onClick={() => onAdjustSession(1)}
              onKeyDown={(event) => handleIconKeyDown(event, () => onAdjustSession(1))}
            />
            <h2>{sessionLength}</h2>
            <FontAwesomeIcon
              className="control-item-icon"
              icon={faArrowDown}
              role="button"
              tabIndex={0}
              aria-label="Decrease session length"
              onClick={() => onAdjustSession(-1)}
              onKeyDown={(event) => handleIconKeyDown(event, () => onAdjustSession(-1))}
            />
          </div>
        </div>
    </div>
  )
}

export default Control
