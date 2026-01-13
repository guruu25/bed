/*  Name: GURUBHARATH MURUGGAN
    Class: DIT 1B04
    Admission Number: 2237053 */


    var mysql=require('mysql');

    var dbConnect={
    
        getConnection:function(){
            var conn=mysql.createConnection({
                host:"localhost",
                user:"bed_dvd_root",
                password:"pa$$woRD123",
                database:"bed_dvd_db"
            }
            );
    
            return conn;
        }
    }
    module.exports=dbConnect;