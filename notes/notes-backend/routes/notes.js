const router = require("express").Router();
const Note = require("../models/Note");
const auth = require("../middleware/auth");

// GET /notes?skip=0&limit=5&search=keyword
router.get("/", auth, async (req, res) => {
  try {
    // Extract query parameters with defaults
    const { skip = 0, limit = 10, search = "" } = req.query;

    // Build a filter object
    const filter = {
      userId: req.userId
    };

    if (search) {
      // Case-insensitive search by title or content
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } }
      ];
    }

    // Fetch paginated notes
    const notes = await Note.find(filter)
      .sort({ createdAt: -1 })
      .skip(parseInt(skip))
      .limit(parseInt(limit));

    // Total count for pagination info
    const total = await Note.countDocuments(filter);

    res.json({ notes, total });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch notes" });
  }
});

router.post("/", auth, async (req, res) => {
  const note = await Note.create({
    title: req.body.title,
    content: req.body.content,
    userId: req.userId
  });
  res.json(note);
});

router.put("/:id", auth, async (req, res) => {
  await Note.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId },
    req.body
  );
  res.json({ message: "Updated" });
});

router.delete("/:id", auth, async (req, res) => {
  await Note.findOneAndDelete({
    _id: req.params.id,
    userId: req.userId
  });
  res.json({ message: "Deleted" });
});

module.exports = router;
