/*  Name: GURUBHARATH MURUGGAN
    Class: DIT 1B04
    Admission Number: 2237053 */


var db = require('./databaseConfig.js');
var config = require('../config.js');
var jwt = require('jsonwebtoken');

const customerDB = {

    //get store address and it's id
    getStore: function (callback) {

        var conn = db.getConnection();
        conn.connect(function (err) {
            if (err) {
                console.log(err);
                return callback(err, null);
            }
            else {
                console.log("***Connected! for store");
                var sql = "SELECT store_id,address FROM bed_dvd_db.store join address on store.address_id=address.address_id";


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

    //add new customer
    addCustomer: function (store_id, first_name, last_name, email, address, callback) {
        //get connection
        const conn = db.getConnection()

        //connect to a database
        console.log("inside backend")
        conn.connect(function (err) {
            if (err) {
                console.log(err);
                return callback(err, null);
            }
            else {
                console.log('connected 1');
                const sql1 = '  insert into address (address, address2, district, city_id, postal_code, phone) values (?, ?, ?,?, ?, ?)';

                //execute sql command
                conn.query(sql1, [address.address_line1, address.address_line2, address.district, address.city_id, address.postal_code, address.phone], function (err, result) {



                    if (err) {
                        console.log(err)
                        return callback(err, null)
                    }
                    else {
                        console.log(result)


                        console.log('connected 2');
                        const sql2 = '  insert into customer (store_id, first_name, last_name, email, address_id) values (?, ?, ?, ?, ?)';

                        //execute sql command
                        conn.query(sql2, [store_id, first_name, last_name, email, result.insertId], function (err, result) {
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
            }
        })
    },

    //update customer
    updateCustomer: function (first_name, last_name, address_line1, address_line2, district, postal_code, city_id, phone, email, callback) {
        //get connection
        const conn = db.getConnection()

        //connect to a database

        conn.connect(function (err) {
            if (err) {
                console.log(err);
                return callback(err, null);

                //update first name and last name
            } if ((first_name != null || first_name != "") && (last_name != null || last_name != "") && (address_line1 == null || address_line1 == "") && (address_line2 == null || address_line2 == "") && (district == null || district == "") && (postal_code == null || postal_code == "") && (phone == null || phone == "") && (city_id == null || city_id == "")) {
                console.log('connected in update customer');
                const sql1 = ' update customer join address on address.address_id=customer.address_id set first_name=?,last_name=? where email=?';
                console.log('after sql')
                //execute sql command

                conn.query(sql1, [first_name, last_name, email], function (err, result) {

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

                return;
            }
            //update address line1 
            if ((address_line1 != null || address_line1 != "") && (address_line2 != null || address_line2 != "") && (district == null || district == "") && (postal_code == null || postal_code == "") && (phone == null || phone == "") && (city_id == null || city_id == "")) {
                console.log('connected');
                const sql1 = ' update customer join address on address.address_id=customer.address_id set address.address=?where email=?';
                console.log('after sql ')
                //execute sql command

                conn.query(sql1, [address_line1, email], function (err, result) {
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
                return;

            }
            //update add1,district,city_id
            if ((address_line1 != null || address_line1 != "") && (address_line2 == null || address_line2 == "") && (district != null || district != "") && (postal_code == null || postal_code == "") && (phone == null || phone == "") && (city_id != null || city_id != "")) {
                console.log('connected');
                const sql1 = ' update customer join address on address.address_id=customer.address_id set address.address=?,city_id=?,district=? where email=?';
                console.log('after sql')
                //execute sql command

                conn.query(sql1, [address_line1, city_id, district, email], function (err, result) {
                    conn.end()
                    if (err) {
                        console.log(err)
                        return callback(err, null)
                    }
                    else {
                        console.log(result)
                        return callback(null, result);
                    }

                })
                return;

            }
            //update add1, add2, district,city_id
            if ((address_line1 != null || address_line1 != "") && (address_line2 != null || address_line2 != "") && (district != null || district != "") && (postal_code == null || postal_code == "") && (phone == null || phone == "") && (city_id != null || city_id != "")) {
                console.log('connected');
                const sql1 = ' update customer join address on address.address_id=customer.address_id set address.address=?,address.address2=?,city_id=?,district=? where email=?';
                console.log('after sql')
                //execute sql command

                conn.query(sql1, [address_line1, address_line2, city_id, district, email], function (err, result) {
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

                return;
            }
            //phone
            if ((address_line1 == null || address_line1 == "") && (address_line2 == null || address_line2 == "") && (district == null || district == "") && (postal_code == null || postal_code == "") && (phone != null || phone != "") && (city_id == null || city_id == "")) {
                console.log('connected');
                const sql1 = ' update customer join address on address.address_id=customer.address_id set phone=? where email=?';
                console.log('after sql')
                //execute sql command

                conn.query(sql1, [phone, email], function (err, result) {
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
                return;

            }
            //postal_code
            if ((address_line1 == null || address_line1 == "") && (address_line2 == null || address_line2 == "") && (district == null || district == "") && (postal_code != null || postal_code != "") && (phone == null || phone == "") && (city_id == null || city_id == "")) {
                console.log('connected');
                const sql1 = ' update customer join address on address.address_id=customer.address_id set address.postal_code=? where email=?';
                console.log('after sql')
                //execute sql command

                conn.query(sql1, [postal_code, email], function (err, result) {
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
                return;
            }
            //add1,district,postal_code,city_id
            if ((address_line1 != null || address_line1 != "") && (address_line2 == null || address_line2 == "") && (district != null || district != "") && (postal_code != null || postal_code != "") && (phone == null || phone == "") && (city_id != null || city_id != "")) {
                console.log('connected');
                const sql1 = ' update customer join address on address.address_id=customer.address_id set address.address=?,address.district,address.postal_code=?,address.city_id where email=?';
                console.log('after sql')
                //execute sql command

                conn.query(sql1, [address_line1, district, postal_code, city_id, email], function (err, result) {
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
                return;
            }
            //same as above but with add2
            if ((address_line1 != null || address_line1 != "") && (address_line2 != null || address_line2 != "") && (district != null || district != "") && (postal_code != null || postal_code != "") && (phone == null || phone == "") && (city_id != null || city_id != "")) {
                console.log('connected');
                const sql1 = ' update customer join address on address.address_id=customer.address_id set address.address=?,address.address2=?,address.district=?,address.postal_code=?,address.city_id=? where email=?';
                console.log('after sql')
                //execute sql command

                conn.query(sql1, [address_line1, address_line2, district, postal_code, city_id, email], function (err, result) {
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
                return;
            }

            //all without add2
            if ((address_line1 != null || address_line1 != "") && (address_line2 == null || address_line2 == "") && (district != null || district != "") && (postal_code != null || postal_code != "") && (phone != null || phone != "") && (city_id != null || city_id != "")) {
                console.log('connected');
                const sql1 = ' update customer join address on address.address_id=customer.address_id set address.address=?,address.district=?,address.postal_code=?,address.city_id=?,address.phone=? where email=?';
                console.log('after sql')
                //execute sql command

                conn.query(sql1, [address_line1, address_line2, district, postal_code, city_id, phone, email], function (err, result) {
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
                return;
            }
            //all, not first and last anme
            if ((address_line1 != null || address_line1 != "") && (address_line2 != null || address_line2 != "") && (district != null || district != "") && (postal_code != null || postal_code != "") && (phone != null || phone != "") && (city_id != null || city_id != "")) {
                console.log('connected');
                const sql1 = ' update customer join address on address.address_id=customer.address_id set address.address=?,address.address2=?,address.district=?,address.postal_code=?,address.city_id=?,address.phone where email=?';
                console.log('after sql')
                //execute sql command

                conn.query(sql1, [address_line1, address_line2, district, postal_code, city_id, phone, email], function (err, result) {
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
                return;
            }

        })
    }
}



module.exports = customerDB;