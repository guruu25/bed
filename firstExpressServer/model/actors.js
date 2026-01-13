/*  Name: GURUBHARATH MURUGGAN
    Class: DIT 1B04
    Admission Number: 2237053 */



var db = require('./databaseConfig.js');
var config = require('../config.js');
var jwt = require('jsonwebtoken');

const actorDB = {

    //add actor
    addActors: function (first_name, last_name, callback) {
        //get connection
        const conn = db.getConnection()

        //connect to a database
        conn.connect(function (err) {
            if (err) {
                console.log(err);
                return callback(err, null);
            }
            else {
                console.log('connected');
                const sql = 'insert into actor (first_name, last_name) values (? , ? )';

                //execute sql command
                conn.query(sql, [first_name, last_name], function (err, result) {
                    conn.end()
                    if (err) {
                        console.log(err)
                        return callback(err, null)
                    }
                    else {
                        console.log(result)
                        
                        return callback(null, result)
                    }
                })
            }
        })

    },

}

module.exports = actorDB;