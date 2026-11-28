// Screenshot capture script using Puppeteer
// Captures 4 screenshots: 1-overview, 2-budget, 3-tracker, 4-mobile

import puppeteer from 'puppeteer';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const shotsDir = join(here, 'screenshots');
const shotsConfig = join(here, 'shots.json');

const shots = JSON.parse(readFileSync(shotsConfig, 'utf8'));

// Start the local server
import { spawn } from 'node:child_process';

const server = spawn('node', ['serve.ts'], { 
  cwd: here,
  stdio: ['ignore', 'pipe', 'pipe']
});

server.stdout.on('data', (data) => {
  console.log(`Server: ${data}`);
});

// Wait for server to be ready
await new Promise(resolve => setTimeout(resolve, 2000));

const browser = await puppeteer.launch({
  headless: true,
  args: [
    '--no-sandbox',
    '--disable-setuid-sandbox',
    '--disable-dev-shm-usage',
    '--disable-gpu',
    '--hide-scrollbars',
  ],
});

try {
  for (const shot of shots) {
    const { file, path, viewport } = shot;
    const width = viewport.width;
    const height = viewport.height;
    const outputPath = join(shotsDir, file);
    
    console.log(`Capturing ${file} (${width}x${height}) at ${path}...`);
    
    const page = await browser.newPage();
    await page.setViewport({ width, height, deviceScaleFactor: 1 });
    
    // Navigate and wait for network idle
    await page.goto(`http://localhost:8080${path}`, { 
      waitUntil: 'networkidle0',
      timeout: 30000 
    });
    
    // Wait for __shotReady to be true
    await page.waitForFunction(() => window.__shotReady === true, { timeout: 10000 });
    
    // Additional wait for any animations
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Capture screenshot
    await page.screenshot({ 
      path: outputPath, 
      fullPage: false,
      type: 'png'
    });
    
    console.log(`  ✅ Saved ${file} (${(await import('node:fs')).promises.stat(outputPath).then(s => s.size)} bytes)`);
    await page.close();
  }
} finally {
  await browser.close();
  server.kill();
}

console.log('Screenshot capture complete!');