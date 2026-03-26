import ShortlistItem from '../models/ShortlistItem.js';

// @desc    Get user shortlist
// @route   GET /api/shortlist
// @access  Private
export const getShortlist = async (req, res) => {
  try {
    const items = await ShortlistItem.find({ user: req.user.id });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add item to shortlist
// @route   POST /api/shortlist
// @access  Private
export const addShortlistItem = async (req, res) => {
  try {
    const item = await ShortlistItem.create({
      ...req.body,
      user: req.user.id
    });
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update shortlist item (status, category, notes)
// @route   PATCH /api/shortlist/:id
// @access  Private
export const updateShortlistItem = async (req, res) => {
  try {
    const item = await ShortlistItem.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete shortlist item
// @route   DELETE /api/shortlist/:id
// @access  Private
export const deleteShortlistItem = async (req, res) => {
  try {
    await ShortlistItem.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    res.json({ message: 'Shortlist item deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
