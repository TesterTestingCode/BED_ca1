const model = require("../models/userModels");

module.exports.readAllUser = (req, res, next) => {
  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error readAllUser", error);
      res.status(500).json(error);
    } else res.status(200).json(results);
  };

  model.selectAll(callback);
};

module.exports.usernameConflict = (req, res, next) => {
  const data = {
    username: req.body?.username,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error usernameConflict:", error);
      res.status(500).json(error);
    } else {
      if (results.length > 0 && results[0]?.user_id != req.params.id) {
        res.status(409).json({ message: "Username already in use by another user" });
      } else {
        next();
      }
    }
  };

  model.checkName(data, callback);
};

module.exports.createNewUser = (req, res, next) => {
  if (req.body?.username == undefined) {
    res.status(400).json({
      message: `Missing required data`,
    });
    return;
  }

  const data = {
    username: req.body?.username,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error createNewUser:", error);
      res.status(500).json(error);
    } else {
      res.locals.user_id = results.insertId;
      next();
    }
  };
  model.insertSingle(data, callback);
};

module.exports.readUserByIdOgRows = (req, res, next) => {
  data = {
    user_id: req.params.id,
  };

  if (res.locals.user_id) {
    data.user_id = res.locals.user_id;
  }

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error getUserById:", error);
      res.status(500).json(error);
    } else {
      if (results.length == 0) {
        res.status(404).json({
          message: "User not found",
        });
      } else if (res.locals.user_id == null) {
        res.status(200).json(results[0]);
      } else {
        res.status(201).json(results[0]);
      }
    }
  };
  model.selectByIdOgRows(data, callback);
};

module.exports.readUserById = (req, res, next) => {
  data = {
    user_id: req.params.id,
  };

  if (req.body?.user_id != undefined) {
    data.user_id = req.body?.user_id;
  }

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error getUserById:", error);
      res.status(500).json(error);
    } else {
      if (results.length == 0) {
        if (req.body?.details == undefined) {
          res.status(404).json({
            message: "User not found",
          });
        } else {
          res.status(400).json({
            message: "User not found",
          });
        }
      } else if (req.body?.user_id != undefined) {
        res.locals.pet_id = results[0].pet_equiped;
        next();
      } else if (res.locals.price != undefined) {
        if (res.locals.price > results[0].currency) {
          res.status(406).json({
            message: "Not enough money",
          });
        } else {
          next();
        }
      } else res.status(200).json(results[0]);
    }
  };
  model.selectById(data, callback);
};

module.exports.updateUserById = (req, res, next) => {
  if (req.body?.username == undefined || req.body?.points == undefined) {
    res.status(400).json({
      message: "Missing required data",
    });
    return;
  }
  const data = {
    user_id: req.params.id,
    username: req.body?.username,
    points: req.body?.points,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error updateUserById:", error);
      res.status(500).json(error);
    } else {
      if (results.affectedRows == 0) {
        res.status(404).json({
          message: "User not found",
        });
      } else next();
    }
  };
  model.updateById(data, callback);
};

module.exports.addPointsToUser = (req, res, next) => {
  data = {
    points: res.locals.points,
    currency: res.locals.points / 5,
    user_id: req.body?.user_id,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error updateUserById:", error);
      res.status(500).json(error);
    } else {
      if (results.affectedRows == 0) {
        res.status(404).json({
          message: "User not found",
        });
      } else {
        next();
      }
    }
  };

  model.updatePoints(data, callback);
};

module.exports.checkPetById = (req, res, next) => {
  const data = {
    user_id: req.params.id,
    pet_id: req.params.pet_id,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error getPetById:", error);
      res.status(500).json(error);
    } else if (res.locals.price == undefined) {
      if (results.length == 0) {
        res.status(400).json({
          message: "Pet not owned by user or user not found",
        });
      } else {
        res.locals.id = results[0].id;
        next();
      }
    } else {
      if (results.length != 0) {
        res.status(409).json({
          message: "Pet already owned by user",
        });
      } else {
        next();
      }
    }
  };
  model.checkPetOwnedByUser(data, callback);
};

module.exports.readAllPetsOwned = (req, res, next) => {
  const data = {
    user_id: req.params.id,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error readAllPetsOwned", error);
      res.status(500).json(error);
    } else res.status(200).json(results);
  };

  model.selectPetsByUser(data, callback);
};

module.exports.readPetEquipedByUser = (req, res, next) => {
  const data = {
    user_id: req.params.id,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error getUserById:", error);
      res.status(500).json(error);
    } else {
      if (results.length == 0) {
        res.status(404).json({
          message: "User not found",
        });
      } else {
        res.locals.id = results[0].pet_equiped;
        next();
      }
    }
  };
  model.selectById(data, callback);
};

module.exports.readPetById = (req, res, next) => {
  const data = {
    id: res.locals.id,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error getUserById:", error);
      res.status(500).json(error);
    } else {
      if (results.length == 0) {
        if (res.locals.points == undefined) {
          res.status(404).json({
            message: "Pet not found",
          });
        } else {
          next();
        }
      } else if (res.locals.points == undefined) {
        if (res.locals.method == null) {
          res.status(200).json(results[0]);
        } else {
          res.status(201).json(results[0]);
        }
      } else {
        if (res.locals.name != null) {
          res.status(200).json(results[0]);
        } else {
          res.locals.modifier = Math.floor(results[0].modifier *(1 + res.locals.points / 1000) * 100 * Math.E) / 100;
          res.locals.name = results[0].name;
          next();
        }
      }
    }
  };
  model.selectPetOfUser(data, callback);
};

module.exports.updateUserPet = (req, res, next) => {
  const data = {
    id: res.locals.id,
    user_id: req.params.id,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error updateUserPet:", error);
      res.status(500).json(error);
    } else {
      if (results.affectedRows == 0) {
        res.status(404).json({
          message: "User not found",
        });
      } else next();
    }
  };

  model.updatePetEquiped(data, callback);
};

module.exports.updatePet = (req, res, next) => {
  const data = {
    id: res.locals.id,
    name: res.locals.name,
    modifier: res.locals.modifier,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error updatePet:", error);
      res.status(500).json(error);
    } else next();
  };

  model.updatePetOwnedById(data, callback);
};

module.exports.rankUsersByPoints = (req, res, next) => {
  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error rankUsersByNumOfPets", error);
      res.status(500).json(error);
    } else res.status(200).json(results);
  };

  model.selectUsersByPoints(callback);
};

module.exports.rankUsersByWealth = (req, res, next) => {
  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error rankUsersByNumOfPets", error);
      res.status(500).json(error);
    } else res.status(200).json(results);
  };

  model.selectUsersByWealth(callback);
};

module.exports.rankUsersByNumOfPets = (req, res, next) => {
  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error rankUsersByNumOfPets", error);
      res.status(500).json(error);
    } else res.status(200).json(results);
  };

  model.selectUsersByNumOfPets(callback);
};
