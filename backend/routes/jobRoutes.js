const router = require("express").Router();
const Job = require("../models/Job");
const Application = require("../models/Application");
const auth = require("../middleware/auth");

/* EMPLOYER POST JOB */
router.post("/", auth(["employer"]), async (req, res) => {
  const job = await Job.create({
    ...req.body,
    postedBy: req.user.id
  });
  res.json(job);
});

/* GET APPROVED JOBS */
router.get("/", async (req, res) => {
  const jobs = await Job.find({ approved: true });
  res.json(jobs);
});

/* APPLY FOR JOB */
router.post("/apply/:id", auth(["candidate"]), async (req, res) => {
  const job = await Job.findById(req.params.id);

  // Simple job matching logic
  const matches = job.skills.filter(skill =>
    req.body.resumeText.includes(skill)
  );

  const application = await Application.create({
    job: job._id,
    candidate: req.user.id,
    resumeText: req.body.resumeText,
    matchScore: matches.length
  });

  res.json(application);
});

module.exports = router;
