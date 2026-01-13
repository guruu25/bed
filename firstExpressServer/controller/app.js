/*  Name: GURUBHARATH MURUGGAN
	Class: DIT 1B04
	Admission Number: 2237053 */

var express = require('express');
var bodyParser = require('body-parser');
var app = express();
var staff = require('../model/staff');
var category = require('../model/category')
var film = require("../model/film")
var actors = require("../model/actors")
var customer = require("../model/customer")
var verifyToken = require('../auth/verifyToken');
var cors = require('cors');
const e = require('express');

app.options('*', cors());
app.use(cors());
var urlencodedParser = bodyParser.urlencoded({ extended: false });


app.use(bodyParser.json());
app.use(urlencodedParser);

//for login
app.post('/staff/login', function (req, res) {
	var email = req.body.email;
	var password = req.body.password;

	staff.loginStaff(email, password, function (err, token, result) {
		if (!err) {
			console.log("Doing login")
			res.statusCode = 200;
			res.setHeader('Content-Type', 'application/json');
			delete result[0]['password'];//clear the password in json data, do not send back to client
			console.log(result);
			res.json({ success: true, UserData: JSON.stringify(result), token: token, status: 'You are successfully logged in!' });
			res.send();
		} else {
			res.status(500);
			res.send(err.statusCode);
		}
	});
});

//for dropdown, display all category
app.get("/category", function (req, res) {


	category.getAllCategory(function (err, result) {

		if (!err) {
			res.status(200).send(result);
		} else {
			res.status(500).send({ "error_msg": "Internal server error" });
		}
	})

})

//search result
app.get('/film/', function (req, res) {
	const title = req.query.title;
	const category_id = req.query.category_id;
	const rental_rate = req.query.rental_rate;

	console.log("category: ", category_id);

	console.log("inside backend")

	film.getResult(title, category_id, rental_rate, function (err, result) {
		if (!err) {
			res.send(result);
		} else {
			res.status(500).send("Some error");
		}
	});
});

//show more
app.get("/film/:film_id", function (req, res) {
	const film_id = req.params.film_id;

	film.showMore(film_id, function (err, result) {
		if (err) {
			res.status(500).send({ "error_msg": "Internal server error" });

		};
		if (result == null) {
			res.status(204).send();
			return;
		}

		res.status(200).send(result);

	})
})

//show review
app.get("/review/:film_id", function (req, res) {
	const film_id = req.params.film_id;

	film.showReview(film_id, function (err, result) {
		if (err) {
			res.status(500).send({ "error_msg": "Internal server error" });

		};
		if (result == null) {
			res.status(204).send();
			return;
		}

		res.status(200).send(result);

	})
})

//add review
app.post("/review", function (req, res) {

	console.log("in backend")
	const content = req.body.content;
	const score = req.body.score;
	const film_id = req.body.film_id

	film.addReview(content, score, film_id, function (err, result) {
		if (err) {
			res.status(500).send({ "error_msg": "Internal server error" });
		} else {
			res.status(201).send({ 'actor_id': result.insertId });
		}
	})

})

//add new actor
app.post("/actors", function (req, res) {

	const first_name = req.body.first_name;
	const last_name = req.body.last_name;

	actors.addActors(first_name, last_name, function (err, result) {
		if (err) {
			res.status(500).send({ "error_msg": "Internal server error" });
		} else if ((first_name == "" || last_name == "")) {
			res.status(400).send({ "actor_id": "missing data" });
			return;
		} else {
			res.status(201).send({ 'actor_id': result.insertId });
		}
	})

})

//get store
app.get('/store', function (req, res) {

	customer.getStore(function (err, result) {
		if (!err) {
			res.send(result);
		} else {
			res.status(500).send("Some error");
		}
	});
});

//add new customer
app.post('/customers', function (req, res) {

	console.log("inside backend");
	const store_id = req.body.store_id
	const first_name = req.body.first_name
	const last_name = req.body.last_name;
	const email = req.body.email
	const address = req.body.address

	console.log(store_id, first_name, last_name, email)
	customer.addCustomer(store_id, first_name, last_name, email, address, function (err, result) {
		if (!err) {
			res.status(201).send({ 'customer_id': result.insertId });
			return;
		}
		if (store_id == "" || first_name == "" || last_name == "" || email == "" || address == "") {
			res.status(400).send({ "error_msg": "missing data" });
		}
		else if (err.errno == 1062) {
			res.status(409).send({ "error_msg": "email already exist" })
		}
		else {
			res.status(500).send({ "error_msg": "Internal server error" });
		}
	})
})

//update customer
app.put('/customer/:email', function (req, res) {

	const email = req.params.email;
	const first_name = req.body.first_name
	const last_name = req.body.last_name
	const address_line1 = req.body.address_line1
	const address_line2 = req.body.address_line2;
	const district = req.body.district;
	const city_id = req.body.city_id;
	const postal_code = req.body.postal_code;
	const phone = req.body.phone;


	customer.updateCustomer(first_name, last_name, address_line1, address_line2, district, postal_code, city_id, phone, email, function (err, result) {
		if (!err) {
			console.log("Success")
			res.status(201).send({ 'customer': "Customer Added" });
			return;
		}
		if (err.errno == 1062) {
			res.status(409).send({ "error_msg": "email already exist" })
		}
		else {
			res.status(500).send({ "error_msg": "Internal server error" });
		}
	})
})


module.exports = app;