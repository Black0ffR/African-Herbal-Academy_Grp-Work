import React, { useEffect, useState } from 'react';
import consoleLogger from '../utils/ConsoleLogger';
import './LoggerControl.css';

function LoggerControl() {
  const [isCapturing, setIsCapturing] = useState(false);
  const [logCount, setLogCount] = useState(0);

  useEffect(() => {
    consoleLogger.startCapture();
    setIsCapturing(true);

    const interval = setInterval(() => {
      setLogCount(consoleLogger.getLogCount());
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  const handleToggleCapture = () => {
    if (isCapturing) {
      consoleLogger.stopCapture();
      setIsCapturing(false);
    } else {
      consoleLogger.startCapture();
      setIsCapturing(true);
    }
  };

  const handleDownload = () => {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `console-logs-${timestamp}.txt`;
    consoleLogger.downloadLogs(filename);
  };

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear all captured logs?')) {
      consoleLogger.clearLogs();
      setLogCount(0);
    }
  };

  return (
    <div className="logger-control">
      <div className="logger-status">
        <span className={`status-indicator ${isCapturing ? 'active' : 'inactive'}`}></span>
        <span className="status-text">
          {isCapturing ? 'Capturing' : 'Stopped'} ({logCount} logs)
        </span>
      </div>
      <div className="logger-actions">
        <button onClick={handleToggleCapture} className="btn-logger">
          {isCapturing ? 'Stop' : 'Start'}
        </button>
        <button onClick={handleDownload} className="btn-logger download" disabled={logCount === 0}>
          Download
        </button>
        <button onClick={handleClear} className="btn-logger clear" disabled={logCount === 0}>
          Clear
        </button>
      </div>
    </div>
  );
}

export default LoggerControl;
