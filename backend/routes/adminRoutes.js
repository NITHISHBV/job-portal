const router = require("express").Router();
const Job = require("../models/Job");
const auth = require("../middleware/auth");

router.put("/approve/:id", auth(["admin"]), async (req, res) => {
  const job = await Job.findByIdAndUpdate(
    req.params.id,
    { approved: true },
    { new: true }
  );
  res.json(job);
});

module.exports = router;
