const express = require("express");
const router = express.Router();
const axios = require("axios");
const User = require("../model/user"); // MongoDB User model
require("dotenv").config();

// 1️ Airtable OAuth redirect
router.get("/airtable", (req, res) => {
  const clientId = process.env.AIRTABLE_CLIENT_ID;
  const redirectUri = process.env.AIRTABLE_REDIRECT_URI;
  const url = `https://airtable.com/oauth2/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code`;
  res.redirect(url);
});

// Airtable OAuth callback
router.get("/airtable/callback", async (req, res) => {
  const code = req.query.code;
  try {
    const tokenResponse = await axios.post("https://airtable.com/oauth2/token", {
      grant_type: "authorization_code",
      code: code,
      client_id: process.env.AIRTABLE_CLIENT_ID,
      client_secret: process.env.AIRTABLE_CLIENT_SECRET,
      redirect_uri: process.env.AIRTABLE_REDIRECT_URI,
    });

    const { access_token, refresh_token } = tokenResponse.data;

    // Airtable user info (optional)
    const userResponse = await axios.get("https://api.airtable.com/v0/meta/me", {
      headers: { Authorization: `Bearer ${access_token}` },
    });

    const airtableUser = userResponse.data;

    // Save / Update in MongoDB
    const user = await User.findOneAndUpdate(
      { email: airtableUser.email },
      { airtableId: airtableUser.id, accessToken: access_token, refreshToken: refresh_token },
      { upsert: true, new: true }
    );

    res.json({ msg: "Login successful", user });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ msg: "Airtable OAuth failed", err: err.message });
  }
});

module.exports = router;
