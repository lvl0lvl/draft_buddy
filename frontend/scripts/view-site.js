// A simple Puppeteer script to view the satellite UI
// Run with: node scripts/view-site.js [optional-url]

import puppeteer from 'puppeteer';

// Get URL from command line or use default localhost
const url = process.argv[2] || 'http://localhost:5173';

(async () => {
  console.log(`Opening ${url} in browser...`);
  
  try {
    const browser = await puppeteer.launch({
      headless: false,
      defaultViewport: null, // Use full window size
    });
    
    const page = await browser.newPage();
    await page.goto(url);
    
    console.log('Browser opened successfully.');
    console.log('Press Ctrl+C in this terminal to close the browser when done.');
    
    // Listen for browser close to exit script
    browser.on('disconnected', () => {
      process.exit(0);
    });
  } catch (error) {
    console.error('Error launching browser:', error);
    process.exit(1);
  }
})(); 