const Timetable = require('../models/Timetable');
const Teacher = require('../models/Teacher');

// Create/Update Timetable
exports.createTimetable = async (req, res) => {
  try {
    const { class: className, section, day, periods } = req.body;

    // Check if timetable exists for this class-section-day
    let timetable = await Timetable.findOne({
      class: className,
      section,
      day
    });

    if (timetable) {
      timetable.periods = periods;
      await timetable.save();
      await timetable.populate('periods.teacher', 'name subject');
      return res.json({ message: 'Timetable updated successfully', timetable });
    }

    timetable = new Timetable({
      class: className,
      section,
      day,
      periods
    });

    await timetable.save();
    await timetable.populate('periods.teacher', 'name subject');

    res.status(201).json({ message: 'Timetable created successfully', timetable });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Timetable by Class and Section
exports.getTimetable = async (req, res) => {
  try {
    const { class: className, section } = req.query;
    
    const query = { class: className };
    if (section) query.section = section;

    const timetable = await Timetable.find(query)
      .populate('periods.teacher', 'name subject')
      .sort({ day: 1 });

    res.json(timetable);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Teacher Timetable
exports.getTeacherTimetable = async (req, res) => {
  try {
    const { teacherId } = req.query;
    
    const timetables = await Timetable.find({
      'periods.teacher': teacherId
    })
      .populate('periods.teacher', 'name subject')
      .sort({ day: 1, 'periods.period': 1 });

    res.json(timetables);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Timetable
exports.deleteTimetable = async (req, res) => {
  try {
    const timetable = await Timetable.findByIdAndDelete(req.params.id);
    if (!timetable) {
      return res.status(404).json({ message: 'Timetable not found' });
    }
    res.json({ message: 'Timetable deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

