class ConsoleLogger {
  constructor() {
    this.logs = [];
    this.originalConsoleLog = console.log.bind(console);
    this.originalConsoleError = console.error.bind(console);
    this.originalConsoleWarn = console.warn.bind(console);
    this.isCapturing = false;
  }

  startCapture() {
    if (this.isCapturing) return;
    
    this.isCapturing = true;
    this.logs = [];
    const self = this;

    console.log = function captureLog(...args) {
      const timestamp = new Date().toISOString();
      let message = '';
      try {
        message = args.map(function(arg) {
          if (typeof arg === 'object' && arg !== null) {
            try {
              return JSON.stringify(arg, null, 2);
            } catch (e) {
              return String(arg);
            }
          }
          return String(arg);
        }).join(' ');
      } catch (e) {
        message = args.join(' ');
      }
      
      self.logs.push('[' + timestamp + '] [LOG] ' + message);
      self.originalConsoleLog.apply(console, args);
    };

    console.error = function captureError(...args) {
      const timestamp = new Date().toISOString();
      let message = '';
      try {
        message = args.map(function(arg) {
          if (typeof arg === 'object' && arg !== null) {
            try {
              return JSON.stringify(arg, null, 2);
            } catch (e) {
              return String(arg);
            }
          }
          return String(arg);
        }).join(' ');
      } catch (e) {
        message = args.join(' ');
      }
      
      self.logs.push('[' + timestamp + '] [ERROR] ' + message);
      self.originalConsoleError.apply(console, args);
    };

    console.warn = function captureWarn(...args) {
      const timestamp = new Date().toISOString();
      let message = '';
      try {
        message = args.map(function(arg) {
          if (typeof arg === 'object' && arg !== null) {
            try {
              return JSON.stringify(arg, null, 2);
            } catch (e) {
              return String(arg);
            }
          }
          return String(arg);
        }).join(' ');
      } catch (e) {
        message = args.join(' ');
      }
      
      self.logs.push('[' + timestamp + '] [WARN] ' + message);
      self.originalConsoleWarn.apply(console, args);
    };

    this.originalConsoleLog('Console Logger: Capture started');
  }

  stopCapture() {
    if (!this.isCapturing) return;
    
    console.log = this.originalConsoleLog;
    console.error = this.originalConsoleError;
    console.warn = this.originalConsoleWarn;
    this.isCapturing = false;
    
    this.originalConsoleLog('Console Logger: Capture stopped');
  }

  downloadLogs(filename) {
    filename = filename || 'console-logs.txt';
    
    if (this.logs.length === 0) {
      alert('No logs captured yet!');
      return;
    }

    const logContent = this.logs.join('\n');
    const blob = new Blob([logContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    this.originalConsoleLog('Downloaded ' + this.logs.length + ' logs to ' + filename);
  }

  getLogs() {
    return this.logs.join('\n');
  }

  clearLogs() {
    this.logs = [];
    this.originalConsoleLog('Console Logger: Logs cleared');
  }

  getLogCount() {
    return this.logs.length;
  }
}

const consoleLogger = new ConsoleLogger();

if (typeof window !== 'undefined') {
  window.consoleLogger = consoleLogger;
}

export default consoleLogger;
