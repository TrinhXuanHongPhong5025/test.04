const chatService = require('../services/chatService');

class ChatController {
  sendMessage(req, res) {
    try {
      const { message } = req.body;
      const reply = chatService.reply(message);
      res.json({ reply });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new ChatController();
