import express from 'express';
import fs from 'fs';
import path from 'path';

const router = express.Router();

// GET /api/config/api-key
router.get('/api-key', (req, res) => {
  try {
    const envPath = path.join(__dirname, '../../.env');
    
    if (!fs.existsSync(envPath)) {
      return res.json({ apiKey: null });
    }
    
    const envContent = fs.readFileSync(envPath, 'utf8');
    const apiKeyMatch = envContent.match(/OPENAI_API_KEY=(.+)/);
    
    if (apiKeyMatch && apiKeyMatch[1] && apiKeyMatch[1] !== 'your_openai_api_key_here') {
      res.json({ apiKey: '***' + apiKeyMatch[1].slice(-4) }); // Only show last 4 characters
    } else {
      res.json({ apiKey: null });
    }
  } catch (error) {
    console.error('Error reading API key:', error);
    res.json({ apiKey: null });
  }
});

// POST /api/config/api-key
router.post('/api-key', (req, res) => {
  try {
    const { apiKey } = req.body;
    
    if (!apiKey || !apiKey.startsWith('sk-')) {
      return res.status(400).json({
        success: false,
        error: 'Invalid API key format'
      });
    }
    
    const envPath = path.join(__dirname, '../../.env');
    let envContent = '';
    
    // Read existing .env file if it exists
    if (fs.existsSync(envPath)) {
      envContent = fs.readFileSync(envPath, 'utf8');
    } else {
      // Create from example if it doesn't exist
      const examplePath = path.join(__dirname, '../../env.example');
      if (fs.existsSync(examplePath)) {
        envContent = fs.readFileSync(examplePath, 'utf8');
      }
    }
    
    // Update or add the API key
    if (envContent.includes('OPENAI_API_KEY=')) {
      envContent = envContent.replace(/OPENAI_API_KEY=.*/, `OPENAI_API_KEY=${apiKey}`);
    } else {
      envContent += `\nOPENAI_API_KEY=${apiKey}\n`;
    }
    
    // Write the updated .env file
    fs.writeFileSync(envPath, envContent);
    
    res.json({
      success: true,
      message: 'API key saved successfully'
    });
  } catch (error) {
    console.error('Error saving API key:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to save API key'
    });
  }
});

export default router;
