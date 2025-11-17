const express = require("express");
const router = express.Router();
const {
  getAllSponsors,
  getSponsorById,
  createSponsor,
  updateSponsor,
  deleteSponsor,
  exportSponsors,
} = require("../controllers/sponsorController");

// Routes
router.get("/sponsors", getAllSponsors);
router.get("/sponsors/export", exportSponsors);
router.get("/sponsors/:id", getSponsorById);
router.post("/sponsors", createSponsor);
router.put("/sponsors/:id", updateSponsor);
router.delete("/sponsors/:id", deleteSponsor);

module.exports = router;
