const model = require("../models/shopModels");

module.exports.readAllPets = (req, res, next) => {
  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error readAllPets", error);
      res.status(500).json(error);
    } else res.status(200).json(results);
  };

  model.selectAll(callback);
};

module.exports.createNewPet = (req, res, next) => {
  if (
    req.body?.name == undefined ||
    req.body?.modifier == undefined ||
    req.body?.price == undefined
  ) {
    res.status(400).json({
      message: `Missing required data`,
    });
    return;
  }

  const data = {
    name: req.body?.name,
    price: req.body?.price,
    modifier: req.body?.modifier,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error createNewPet:", error);
      res.status(500).json(error);
    } else {
      res.locals.method = "post";
      res.locals.pet_id = results.insertId;
      next();
    }
  };
  model.insertSingle(data, callback);
};

module.exports.readPetById = (req, res, next) => {
  data = {
    id: req.params.id,
  };

  if (res.locals.pet_id != null) {
    data = {
      id: res.locals.pet_id,
    };
  } else if (req.params.pet_id != null) {
    data = {
      id: req.params.pet_id,
    };
  }

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error getPetById:", error);
      res.status(500).json(error);
    } else {
      if (results.length == 0) {
        res.status(404).json({
          message: "Pet not found",
        });
      } else if (req.params.pet_id == null) {
        if (res.locals.method == null) {
          res.status(200).json(results[0]);
        } else {
          res.status(201).json(results[0]);
        }
      } else {
        res.locals.name = results[0].name;
        res.locals.modifier = results[0].modifier;
        res.locals.price = results[0].price;
        next();
      }
    }
  };

  model.selectById(data, callback);
};

module.exports.updatePetById = (req, res, next) => {
  if (
    req.body?.name == undefined ||
    req.body?.modifier == undefined ||
    req.body?.price == undefined
  ) {
    res.status(400).json({
      message: "Missing required data",
    });
    return;
  }
  data = {
    id: req.params.id,
    name: req.body?.name,
    price: req.body?.price,
    modifier: req.body?.modifier,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error updatePetById:", error);
      res.status(500).json(error);
    } else {
      if (results.affectedRows == 0) {
        res.status(404).json({
          message: "Pet not found",
        });
      } else {
        next();
      }
    }
  };
  model.updateById(data, callback);
};

module.exports.deletePetById = (req, res, next) => {
  const data = {
    id: req.params.id,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error deletePetById:", error);
      res.status(500).json(error);
    } else {
      if (results.affectedRows == 0) {
        res.status(404).json({
          message: "Pet not found",
        });
      } else {
        res.status(204).json();
      }
    }
  };

  model.deleteById(data, callback);
};

module.exports.updateUserCurrency = (req, res, next) => {
  const data = {
    id: req.params.id,
    price: res.locals.price,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error updateUserCurrency:", error);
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
  model.userPays(data, callback);
};

module.exports.createNewOwnerRecord = (req, res, next) => {
  const data = {
    name: res.locals.name,
    user_id: req.params.id,
    modifier: res.locals.modifier,
    pet_id: req.params.pet_id,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error createNewPet:", error);
      res.status(500).json(error);
    } else {
      res.locals.method = "post";
      res.locals.id = results.insertId;
      next();
    }
  };
  model.insertOwnerRecord(data, callback);
};
