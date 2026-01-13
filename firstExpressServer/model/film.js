/*  Name: GURUBHARATH MURUGGAN
    Class: DIT 1B04
    Admission Number: 2237053 */

var db = require('./databaseConfig.js');
var config = require('../config.js');
var jwt = require('jsonwebtoken');

var filmDB = {

    //show the result after clicking search
    getResult: function (title, category_id, rental_rate, callback) {

        var conn = db.getConnection();
        conn.connect(function (err) {
            if (err) {
                console.log(err);
                return callback(err, null);
            }
            //only for title
            else if ((title != null || title != "") && (category_id == null || category_id == "") && (rental_rate == null || rental_rate == "")) {
                console.log("Connected for title only");
                var sql = "select title, film_id,release_year, rating from film where title like CONCAT('%', UPPER(?), '%')";
                //console.log("title: " + sql)
                conn.query(sql, [title], function (err, result) {
                    // console.log("sql in: " + sql)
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
            //Search by category
            else if ((title == null || title == "") && (category_id != null || category_id != "") && (rental_rate == null || rental_rate == "")) {
                console.log("Connected for category only");
                var sql = "select film_category.film_id,film.title, film.rating, film.release_year from category join film_category on film_category.category_id = category.category_id join film on film.film_id=film_category.film_id where category.name=?";

                conn.query(sql, [category_id], function (err, result) {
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
            //search max price only
            else if ((title == null || title == "") && (category_id == null || category_id == "") && (rental_rate != null || rental_rate != "")) {
                console.log("Connected for maxprice only");
                var sql = "select title, release_year,film_id, rating , rental_rate from film where (rental_rate between  0.99 and ?) order by rental_rate asc ";

                conn.query(sql, [rental_rate], function (err, result) {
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
            //title and max price
            else if ((title != null || title != "") && (category_id == null || category_id == "") && (rental_rate != null || rental_rate != "")) {
                console.log("Connected for title and max price only");
                var sql = "select title, release_year,film_id, rating from film where (rental_rate between  0.99 and ?) and title like CONCAT('%', UPPER(?), '%') order by rental_rate asc";

                conn.query(sql, [rental_rate, title], function (err, result) {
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
            //search category and maxprice
            else if ((title == null || title == "") && (category_id != null || category_id != "") && (rental_rate != null || rental_rate != "")) {
                console.log("Connected for category and maxprice only");
                var sql = "select film_category.film_id,film.film_id, film.title, film.rating, film.release_year from category join film_category on film_category.category_id = category.category_id join film on film.film_id=film_category.film_id where (rental_rate between  0.99 and ?) and  category.name=? order by rental_rate asc";

                conn.query(sql, [rental_rate, category_id], function (err, result) {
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

    //show more details after clicking view
    showMore: function (film_id, callback) {

        const conn = db.getConnection()

        conn.connect(function (err) {
            if (err) {
                console.log(err);
                return callback(err, null);
            }
            else {
                console.log('connected');
                const sql = 'SELECT film.title,category.name, actor.first_name, actor.last_name,film.release_year,  film.description,film.rating from film join film_category on film.film_id = film_category.film_id join category on film_category.category_id = category.category_id join film_actor on film.film_id = film_actor.film_id join actor on film_actor.actor_id = actor.actor_id where film.film_id = ?';

                //execute sql command
                conn.query(sql, [film_id], function (err, result) {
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

    //show review
    showReview: function (film_id, callback) {

        const conn = db.getConnection()

        conn.connect(function (err) {
            if (err) {
                console.log(err);
                return callback(err, null);
            }
            else {
                console.log('connected');
                const sql = 'select*from review where film_id=?';

                //execute sql command
                conn.query(sql, [film_id], function (err, result) {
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

    //add review
    addReview: function (content, score, film_id, callback) {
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
                const sql = 'insert into review (content, score,film_id) values (? , ? ,?)';

                //execute sql command
                conn.query(sql, [content, score, film_id], function (err, result) {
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

};

module.exports = filmDB;

