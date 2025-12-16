const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/health', (req, res) => {
  console.log('Health check called at', new Date().toISOString());
  res.json({ 
    status: 'OK', 
    message: 'Server is running!',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/boards', (req, res) => {
  res.json({
    success: true,
    data: [
      {
        id: '1',
        title: 'Тестовая доска',
        tasks: [
          { id: '1', title: 'Тестовая задача', status: 'backlog' }
        ]
      }
    ]
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Сервер запущен на порту ${PORT}`);
  console.log(`✅ Health: http://localhost:${PORT}/health`);
  console.log(`📊 API: http://localhost:${PORT}/api/boards`);
});