const { getAllUnpaidJobs, payForJob } = require('../services/jobs.service');

const getAllUnpaid = async (req, res, next) => {
  const { id: profileId, type: profileType } = req.profile;

  try {
    const jobs = await getAllUnpaidJobs(profileId, profileType);
    return res.json(jobs);
  } catch (error) {
    return next(error);
  }
};

const pay = async (req, res, next) => {
  const { job_id: jobId } = req.params;

  try {
    const job = await payForJob(req.profile, jobId);
    return res.json(job);
  } catch (err) {
    return next(err);
  }
};

module.exports = { getAllUnpaid, pay };
