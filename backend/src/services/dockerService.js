import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

/**
 * Executes code inside a Docker container
 * @param {string} code - Source code to run
 * @param {string} language - e.g. 'python', 'javascript', 'java'
 * @returns {Promise<{stdout: string, stderr: string}>}
 */
export const runInDocker = async (code, language) => {
  // TODO: Implement sandboxed Docker execution
  // Example: docker run --rm -i python:3.11 python -c "<code>"
  throw new Error('Docker execution not yet implemented');
};
