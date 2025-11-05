const Notice = require('../models/Notice');

// Create Notice
exports.createNotice = async (req, res) => {
  try {
    const notice = new Notice({
      ...req.body,
      postedBy: req.user.id
    });
    await notice.save();
    await notice.populate('postedBy', 'name role');
    res.status(201).json({ message: 'Notice created successfully', notice });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Notices
exports.getAllNotices = async (req, res) => {
  try {
    const { targetAudience, priority } = req.query;
    const query = {};

    // Filter by target audience
    if (targetAudience && targetAudience !== 'all') {
      query.$or = [
        { targetAudience: targetAudience },
        { targetAudience: 'all' }
      ];
    }

    if (priority) query.priority = priority;

    // Filter out expired notices
    query.$or = [
      { expiryDate: null },
      { expiryDate: { $gte: new Date() } }
    ];

    const notices = await Notice.find(query)
      .populate('postedBy', 'name role')
      .sort({ createdAt: -1 });

    res.json(notices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Single Notice
exports.getNotice = async (req, res) => {
  try {
    const notice = await Notice.findById(req.params.id)
      .populate('postedBy', 'name role');
    
    if (!notice) {
      return res.status(404).json({ message: 'Notice not found' });
    }
    res.json(notice);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Notice
exports.updateNotice = async (req, res) => {
  try {
    const notice = await Notice.findById(req.params.id);
    
    if (!notice) {
      return res.status(404).json({ message: 'Notice not found' });
    }

    // Only admin or the person who posted can update
    if (req.user.role !== 'admin' && notice.postedBy.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this notice' });
    }

    Object.assign(notice, req.body);
    await notice.save();
    await notice.populate('postedBy', 'name role');

    res.json({ message: 'Notice updated successfully', notice });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Notice
exports.deleteNotice = async (req, res) => {
  try {
    const notice = await Notice.findById(req.params.id);
    
    if (!notice) {
      return res.status(404).json({ message: 'Notice not found' });
    }

    // Only admin or the person who posted can delete
    if (req.user.role !== 'admin' && notice.postedBy.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this notice' });
    }

    await Notice.findByIdAndDelete(req.params.id);
    res.json({ message: 'Notice deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

