const pool = require('../services/db');

module.exports.selectAll = (callback) => {

    SQLSTATMENT = 
    `
    SELECT user_id, username, points FROM User;
    `

    pool.query(SQLSTATMENT, callback);
}

module.exports.insertSingle = (data,callback) => {
    
    SQLSTATMENT = 
    `
    INSERT INTO User (username)
    VALUES (?);
    `
    const VALUES = [data.username]

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.selectById = (data,callback) => {

    SQLSTATMENT = 
    `
    SELECT * FROM User
    WHERE user_id = ?;
    `
    const VALUES = [data.user_id]

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.selectByIdOgRows = (data,callback) => {

    SQLSTATMENT = 
    `
    SELECT user_id, username, points FROM User
    WHERE user_id = ?;
    `
    const VALUES = [data.user_id]

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.updateById = (data,callback) => {

    SQLSTATMENT = 
    `
    UPDATE User 
    SET username = ?, points = ?
    WHERE user_id = ?;
    `
    const VALUES = [data.username, data.points, data.user_id]

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.checkName = (data,callback) => {

    SQLSTATMENT = 
    `
    SELECT * FROM User
    WHERE username = ?;
    `

    const VALUES = [data.username]

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.updatePoints = (data,callback) => {

    SQLSTATMENT = 
    `
    UPDATE USER
    SET points = points + ?, currency = currency + ?
    WHERE user_id = ?;
    `

    const VALUES = [data.points, data.currency, data.user_id]

    pool.query(SQLSTATMENT, VALUES, callback);
}

// pet

module.exports.selectPetsByUser = (data,callback) => {

    SQLSTATMENT = 
    `
    SELECT * FROM PetsOwned
    WHERE user_id = ?;
    `

    const VALUES = [data.user_id]

    pool.query(SQLSTATMENT, VALUES, callback);

}

module.exports.selectPetOfUser = (data,callback) => {

    SQLSTATMENT =
    `
    SELECT * FROM PetsOwned
    WHERE id = ?;
    `

    const VALUES = [data.id]

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.checkPetOwnedByUser = (data,callback) => {

    SQLSTATMENT = 
    `
    SELECT * FROM PetsOwned
    WHERE user_id = ? AND pet_id = ?;
    `

    const VALUES = [data.user_id,data.pet_id]

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.updatePetEquiped = (data,callback) => {

    SQLSTATMENT = 
    `
    UPDATE User 
    SET pet_equiped = ?
    WHERE user_id = ?;
    `
    const VALUES = [data.id, data.user_id]

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.updatePetOwnedById = (data,callback) => {

    SQLSTATMENT = 
    `
    UPDATE PetsOwned 
    SET name = ?, modifier = ?
    WHERE id = ?;
    `
    const VALUES = [data.name,data.modifier,data.id]

    pool.query(SQLSTATMENT, VALUES, callback);
}

// rankings

module.exports.selectUsersByWealth =(callback) => {
    SQLSTATMENT = 
    `
    SELECT user_id, currency AS money FROM User
    ORDER BY money DESC; 
    `

    pool.query(SQLSTATMENT, callback);
}

module.exports.selectUsersByNumOfPets =(callback) => {
    SQLSTATMENT = 
    `
    SELECT user_id, COUNT(pet_id) AS Num_Of_Pets_Owned FROM PetsOwned
    GROUP BY user_id
    ORDER BY NUM_OF_PETS_OWNED DESC;
    `

    pool.query(SQLSTATMENT, callback);
}

module.exports.selectUsersByPoints =(callback) => {
    SQLSTATMENT = 
    `
    SELECT user_id, points From User   ORDER BY points DESC; 
    `

    pool.query(SQLSTATMENT, callback);
}