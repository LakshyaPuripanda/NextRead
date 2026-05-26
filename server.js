const express = require('express');

const app = express();

app.set('view engine', 'ejs');  
app.use(express.static('public'));

//HTTP METHODS 
// GET - to retrieve data from the server
// POST - to send data to the server
// PUT - to update data on the server
// DELETE - to delete data from the server  
// PATCH - to update a part of the data on the server
//ALL - to handle all HTTP methods


// STRING PATTERN PATH
// app.get(/ab?cd/, (req, res) => {
//   res.send('It will render either "abcd" or "acd"');
// }); 

//Regex pattern path
app.get(/x/, (req, res) => {
 res.send('<h1>It will render "x" followed by any character..There shall be character x in the url</h1>');
});   

//Regex
app.get(/^\/users\/[0-9]{4}$/, (req, res) => {
 res.send('It will render if the url is in the format "/users/1234" where 1234 is a four-digit number');
});


//HTTP METHODS
// app.get('/books', (req, res) => {
//     res.send('All Books');
// });

// app.post('/books', (req, res) => {
//     res.send('Book Created');
// }
// );

// app.put('/books/:id', (req, res) => {
//     res.send(`Book with id ${req.params.id} updated`);
// });

// app.delete('/books/:id', (req, res) => {
//     res.send(`Book with id ${req.params.id} deleted`);
// });

// app.patch('/books/:id', (req, res) => {
//     res.send(`Book with id ${req.params.id} partially updated`);
// });

app.route('/books')
  .get((req, res) => {
    res.send('All Books');  
    })

    .post((req, res) => {

    res.send('Book Created');
    })
    .put((req, res) => {
    res.send('Book Updated');
    })
    .delete((req, res) => {
    res.send('Book Deleted');
    })
    .patch((req, res) => {
    res.send('Book Partially Updated');
    });
    
app.get('/', (req, res) => {
  res.render('index');
}); 


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});

