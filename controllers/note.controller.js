const redisClient = require('../config/redis');

exports.saveNote = async (req, res) => {
  try {
    const { note } = req.body;
    const username = req.user.username;

    if (!note) {
      return res.status(400).json({ success: false, message: 'Note content is required.' });
    }

    // Store in Redis with expiration of 600 seconds (10 minutes)
    await redisClient.setEx(`note:${username}`, 600, note);

    res.status(200).json({
      success: true,
      message: 'Note saved successfully.'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

exports.getNote = async (req, res) => {
  try {
    const username = req.user.username;
    const note = await redisClient.get(`note:${username}`);

    if (!note) {
      return res.status(404).json({ success: false, message: 'Note has expired or does not exist.' });
    }

    res.status(200).json({
      success: true,
      note
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

exports.deleteNote = async (req, res) => {
  try {
    const username = req.user.username;
    const deletedCount = await redisClient.del(`note:${username}`);

    if (deletedCount === 0) {
      return res.status(404).json({ success: false, message: 'No note found to delete.' });
    }

    res.status(200).json({
      success: true,
      message: 'Note deleted successfully from Redis.'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};