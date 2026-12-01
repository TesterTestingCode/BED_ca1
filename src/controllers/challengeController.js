const model = require("../models/challengeModels");

module.exports.readAllChallenges = (req, res, next) => {
  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error readAllChallenges:", error);
      res.status(500).json(error);
    } else res.status(200).json(results);
  };
  model.selectAll(callback);
};

module.exports.createNewChallenge = (req, res, next) => {
  if (
    req.body?.user_id == null ||
    req.body?.description == null ||
    req.body?.points == null
  ) {
    res.status(400).json({
      message: `Missing required data`,
    });
    return;
  }

  const data = {
    description: req.body?.description,
    points: req.body?.points,
    user_id: req.body?.user_id,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error createNewChallenge:", error);
      res.status(500).json(error);
    } else {
      res.locals.insertId = results.insertId;
      next();
    }
  };
  model.insertSingle(data, callback);
};

module.exports.readChallengeById = (req, res, next) => {
  data = {
    challenge_id: req.params.id,
  };

  if (res.locals.insertId != null && req.body?.details == null) {
    data = {
      challenge_id: res.locals.insertId,
    };
  }

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error getChallengeById:", error);
      res.status(500).json(error);
    } else {
      if (results.length == 0) {
        res.status(404).json({ message: "challenge not found" });
      } else if (res.locals.insertId != null) {
        if (req.body?.details == null) {
          res.status(201).json(results[0]);
        } else {
          res.locals.points = results[0].points;
          next();
        }
      } else {
        res.status(200).json("fish");
      }
    }
  };
  model.selectById(data, callback);
};

module.exports.checkChallengeById = (req, res, next) => {
  if (
    req.body?.user_id == null ||
    req.body?.description == null ||
    req.body?.points == null
  ) {
    res.status(400).json({
      message: `Missing required data`,
    });
    return;
  }

  const data = {
    challenge_id: req.params.id,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error getChallengeById:", error);
      res.status(500).json(error);
    } else {
      if (results.length == 0) {
        res.status(404).json({ message: "challenge not found" });
      } else if (req.body?.user_id == results[0].creator_id) {
        next();
      } else {
        res.status(403).json({ message: "User not creator of challenge" });
      }
    }
  };
  model.selectById(data, callback);
};

module.exports.updateChallengeById = (req, res, next) => {
  const data = {
    description: req.body?.description,
    points: req.body?.points,
    creator_id: req.body?.user_id,
    challenge_id: req.params.id,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error updatePlayerById:", error);
      res.status(500).json(error);
    } else {
      if (results.affectedRows == 0) {
        res.status(404).json({
          message: "Challenge not found",
        });
      } else {
        next();
      }
    }
  };
  model.updateById(data, callback);
};

module.exports.deleteChallengeById = (req, res, next) => {
  const data = {
    challenge_id: req.params.id,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error deleteChallengeById:", error);
      res.status(500).json(error);
    } else {
      if (results.affectedRows == 0) {
        res.status(404).json({
          message: "Challenge not found",
        });
      } else {
        next();
      }
    }
  };

  model.deleteById(data, callback);
};

module.exports.removeCompletionById = (req, res, next) => {
  const data = {
    challenge_id: req.params.id,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error deleteChallengeById:", error);
      res.status(500).json(error);
    } else {
      res.status(204).send();
    }
  };

  model.deleteCompletionById(data, callback);
};

module.exports.createNewRecord = (req, res, next) => {
  if (req.body?.user_id == undefined || req.body?.details == undefined) {
    res.status(400).json({
      message: "Missing required data",
    });
    return;
  }
  const data = {
    details: req.body?.details,
    user_id: req.body?.user_id,
    challenge_id: req.params.id,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error createNewRecord:", error);
      res.status(500).json(error);
    } else {
      res.locals.insertId = results.insertId;
      next();
    }
  };

  model.insertRecord(data, callback);
};

module.exports.readRecordById = (req, res, next) => {
  data = {
    record_id: res.locals.insertId,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error getChallengeById:", error);
      res.status(500).json(error);
    } else {
      if (results.length == 0) {
        res.status(404).json({ message: "challenge not found" });
      } else res.status(201).json(results[0]);
    }
  };
  model.selectRecordById(data, callback);
};

module.exports.readRecordByChallenge = (req, res, next) => {
  const data = {
    challenge_id: req.params.id,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error getChallengeById:", error);
      res.status(500).json(error);
    } else {
      if (results.length == 0) {
        res.status(404).json({ message: "challenge  not found" });
      } else res.status(200).json(results);
    }
  };

  model.selectRecordByChallenge(data, callback);
};
