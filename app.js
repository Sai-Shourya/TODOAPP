var express= require('express');
var todoController= require('./todoController');

var app=express();

app.set('view engine','ejs');

todoController(app);

app.listen(3000);




