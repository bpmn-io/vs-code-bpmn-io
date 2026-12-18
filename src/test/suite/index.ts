import { globSync } from 'node:fs';
import * as path from 'node:path';
import Mocha from 'mocha';

export async function run() {

  // Create the mocha test
  const mocha = new Mocha({
    ui: 'tdd',
    color: true
  });

  const testsRoot = path.resolve(__dirname, '..');

  const files = globSync('**/**.test.js', { cwd: testsRoot });

  // Add files to the test suite
  files.forEach(f => mocha.addFile(path.resolve(testsRoot, f)));

  await new Promise((resolve, reject) => {

    mocha.run(failures => {
      if (failures > 0) {
        reject(new Error(`${failures} tests failed.`));
      } else {
        resolve(null);
      }
    });
  });
}
