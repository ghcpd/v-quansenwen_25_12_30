/**
 * Auto Test Runner
 * Detects OS and runs appropriate test script
 * Saves logs to logs/ui_test.log
 */

import { execSync, spawnSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import os from 'os';

// Configuration
const PROJECT_NAME = 'Claude-Opus-4.5 Web IM';
const LOG_DIR = 'logs';
const LOG_FILE = path.join(LOG_DIR, 'ui_test.log');

// Features to validate
const FEATURES = [
  'Quote (Reply) Messages',
  'Image Messages',
  'Emoji Sending',
  'Show User Profile'
];

// Files to check
const FILES_TO_CHECK = [
  'src/types/index.ts',
  'src/App.tsx',
  'src/components/MessageBubble.tsx',
  'src/components/MessageInput.tsx',
  'src/components/ChatWindow.tsx',
  'src/components/ConversationItem.tsx',
  'src/components/ContactPanel.tsx'
];

/**
 * Create log directory if it doesn't exist
 */
function ensureLogDir() {
  if (!fs.existsSync(LOG_DIR)) {
    fs.mkdirSync(LOG_DIR, { recursive: true });
  }
}

/**
 * Get current timestamp
 */
function getTimestamp() {
  return new Date().toISOString();
}

/**
 * Write to log file
 */
function log(message) {
  const timestamp = getTimestamp();
  const logMessage = `[${timestamp}] ${message}\n`;
  fs.appendFileSync(LOG_FILE, logMessage);
  console.log(message);
}

/**
 * Detect operating system
 */
function detectOS() {
  const platform = os.platform();
  if (platform === 'win32') {
    return 'windows';
  } else if (platform === 'darwin' || platform === 'linux') {
    return 'unix';
  }
  return 'unknown';
}

/**
 * Run the appropriate test script
 */
function runTests() {
  const osType = detectOS();
  let result;
  
  log(`Detected OS: ${osType}`);
  
  try {
    if (osType === 'windows') {
      log('Running Windows test script (run_test.bat)...');
      result = spawnSync('cmd', ['/c', 'run_test.bat'], {
        encoding: 'utf-8',
        cwd: process.cwd()
      });
    } else if (osType === 'unix') {
      log('Running Unix test script (run_test.sh)...');
      // Make script executable
      try {
        execSync('chmod +x run_test.sh', { encoding: 'utf-8' });
      } catch (e) {
        // Ignore chmod errors on some systems
      }
      result = spawnSync('bash', ['run_test.sh'], {
        encoding: 'utf-8',
        cwd: process.cwd()
      });
    } else {
      throw new Error(`Unsupported OS: ${os.platform()}`);
    }
    
    return result;
  } catch (error) {
    log(`Error running tests: ${error.message}`);
    return { status: 1, stdout: '', stderr: error.message };
  }
}

/**
 * Check if required files exist
 */
function checkFiles() {
  const results = [];
  
  for (const file of FILES_TO_CHECK) {
    const exists = fs.existsSync(file);
    results.push({ file, exists });
  }
  
  return results;
}

/**
 * Main function
 */
function main() {
  // Setup
  ensureLogDir();
  
  // Clear previous log
  if (fs.existsSync(LOG_FILE)) {
    fs.unlinkSync(LOG_FILE);
  }
  
  // Header
  log('==========================================');
  log('UI Feature Validation - Auto Test Runner');
  log('==========================================');
  log(`Project: ${PROJECT_NAME}`);
  log(`Timestamp: ${getTimestamp()}`);
  log(`Platform: ${os.platform()} (${os.arch()})`);
  log(`Node.js: ${process.version}`);
  log('');
  
  // Log features being validated
  log('Features to validate:');
  FEATURES.forEach((feature, index) => {
    log(`  ${index + 1}. ${feature}`);
  });
  log('');
  
  // Check file existence
  log('Checking file existence:');
  const fileResults = checkFiles();
  let allFilesExist = true;
  
  for (const { file, exists } of fileResults) {
    const status = exists ? 'EXISTS' : 'MISSING';
    log(`  [${status}] ${file}`);
    if (!exists) allFilesExist = false;
  }
  log('');
  
  if (!allFilesExist) {
    log('ERROR: Some required files are missing!');
    log('FINAL STATUS: FAIL');
    process.exit(1);
  }
  
  // Run platform-specific tests
  log('Running platform-specific tests...');
  log('');
  
  const testResult = runTests();
  
  // Log test output
  if (testResult.stdout) {
    log('--- Test Output ---');
    testResult.stdout.split('\n').forEach(line => {
      if (line.trim()) log(line);
    });
  }
  
  if (testResult.stderr) {
    log('--- Test Errors ---');
    testResult.stderr.split('\n').forEach(line => {
      if (line.trim()) log(line);
    });
  }
  
  log('');
  log('==========================================');
  
  // Final status
  const passed = testResult.status === 0;
  
  log(`FINAL STATUS: ${passed ? 'PASS' : 'FAIL'}`);
  log(`Log saved to: ${LOG_FILE}`);
  log('==========================================');
  
  process.exit(passed ? 0 : 1);
}

// Run
main();
