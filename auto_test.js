import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import os from 'os';

// Detect operating system
const platform = os.platform();
const isWindows = platform === 'win32';

// Create logs directory if it doesn't exist
const logsDir = path.join(__dirname, 'logs');
if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir, { recursive: true });
}

// Log file path
const logFile = path.join(logsDir, 'ui_test.log');

// Function to write to log file
function log(message) {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] ${message}\n`;
    console.log(message);
    fs.appendFileSync(logFile, logMessage);
}

// Function to run command and capture output
function runCommand(command) {
    try {
        const output = execSync(command, { encoding: 'utf8' });
        return { success: true, output };
    } catch (error) {
        return { success: false, output: error.stdout + error.stderr };
    }
}

// Main test execution
function main() {
    // Clear or create log file
    if (fs.existsSync(logFile)) {
        fs.unlinkSync(logFile);
    }
    
    log('========================================');
    log('Auto Test Runner');
    log('========================================');
    log(`Project: Web IM Messaging Enhancements`);
    log(`Platform: ${platform}`);
    log(`Node Version: ${process.version}`);
    log(`Working Directory: ${__dirname}`);
    log('========================================');
    log('');
    
    // Determine which test script to run
    const testScript = isWindows ? 'run_test.bat' : 'run_test.sh';
    const testCommand = isWindows ? testScript : `bash ${testScript}`;
    
    log(`Running test script: ${testScript}`);
    log('');
    
    // Run the test script
    const result = runCommand(testCommand);
    
    // Log the output
    log(result.output);
    
    // Summary
    log('');
    log('========================================');
    log('Test Execution Complete');
    log('========================================');
    
    if (result.success) {
        log('Status: PASS');
        log('All features validated successfully.');
        process.exit(0);
    } else {
        log('Status: FAIL');
        log('Some tests failed. Please review the log above.');
        process.exit(1);
    }
}

// Run the tests
main();
