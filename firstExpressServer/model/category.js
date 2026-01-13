/*  Name: GURUBHARATH MURUGGAN
    Class: DIT 1B04
    Admission Number: 2237053 */

var db = require('./databaseConfig.js');
var config = require('../config.js');
var jwt = require('jsonwebtoken');

var categoryDB = {

    //show all categories
    getAllCategory: function (callback) {

        var conn = db.getConnection();
        conn.connect(function (err) {
            if (err) {
                console.log(err);
                return callback(err, null);
            }
            else {
                console.log("***Connected! for category");

                var sql = `SELECT name FROM category;`;


                conn.query(sql, function (err, result) {
                    conn.end();
                    if (err) {
                        console.log(err);
                        return callback(err, null);
                    } else {
                        console.log(result);
                        return callback(null, result);
                    }
                });
            }
        });
    },
};

module.exports = categoryDB;

