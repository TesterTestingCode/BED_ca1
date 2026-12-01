const pool = require('../services/db');

module.exports.selectAll = (callback) => {

    SQLSTATMENT = 
    `
    SELECT * FROM Pets
    `

    pool.query(SQLSTATMENT, callback);

}

module.exports.insertSingle = (data,callback) => {
    
    SQLSTATMENT = 
    `
    INSERT INTO Pets (name, price, modifier)
    VALUES (?,?,?);
    `
    const VALUES = [data.name,data.price,data.modifier]

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.selectById = (data,callback) => {

    SQLSTATMENT = 
    `
    SELECT * FROM Pets
    WHERE id = ?;
    `
    const VALUES = [data.id]

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.updateById = (data,callback) => {

    SQLSTATMENT = 
    `
    UPDATE Pets
    SET name = ?, price = ?, modifier = ?
    WHERE id = ?;
    `
    const VALUES = [data.name, data.price, data.modifier, data.id]

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.deleteById = (data,callback) => {
    
    const SQLSTATMENT = 
    `
    DELETE FROM Pets 
    WHERE id = ?;
    `;
    const VALUES = [data.id];

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.insertOwnerRecord = (data,callback) => {

    const SQLSTATMENT = 
    `
    INSERT INTO PetsOwned (name, pet_id, user_id, modifier)
    VALUES (?,?,?,?);
    `

    const VALUES = [data.name,data.pet_id,data.user_id,data.modifier];

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.userPays = (data,callback) => {

    const SQLSTATMENT = 
    `
    UPDATE User 
    SET currency = currency - ?
    WHERE user_id = ?;
    `

    const VALUES = [data.price,data.id];

    pool.query(SQLSTATMENT, VALUES, callback);
}