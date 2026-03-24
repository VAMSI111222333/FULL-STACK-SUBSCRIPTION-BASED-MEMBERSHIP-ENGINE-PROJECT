const User = require("../models/User");

const checkTier = (requiredTier) => {

  return async (req, res, next) => {

    try {

      const { email } = req.body;

      const user = await User.findOne({ email });

      if (!user) {
        return res.json({ message: "User not found" });
      }

      const tiers = ["free","basic","premium"];

      const userTierIndex = tiers.indexOf(user.tier);
      const requiredTierIndex = tiers.indexOf(requiredTier);

      if (userTierIndex < requiredTierIndex) {
        return res.json({
          message: "Upgrade subscription to access this feature"
        });
      }

      next();

    } catch (error) {

      console.log(error);

      res.status(500).json({
        message: "Server error"
      });

    }

  };

};

module.exports = checkTier;