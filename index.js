const express = require('express');
const Joi = require('joi');

const app = express();

const port = 3000;
app.use(express.json())

const genres = [
    {id: 1, "genre": "horror"},
    {id: 2, "genre": "romantic"},
    {id: 3, "genre": "action"},
    {id: 4, "genre": "history"},
    {id: 5, "genre": "sport"}
];
// home route
app.get('/', (req, res)=> {
    res.send("This is the root");
});


// getting all the genres of the movies
app.get('/vidly.com/api/genres', (req, res)=>{
    res.send(genres);
});


//get by the id of the movies
app.get('/vidly.com/api/genres/:id', (req, res)=>{
    const movie = genres.find(m => m.id === parseInt(req.params.id));
    if(!movie) 
        return res.status(404).send(" There is no movie by the id");

    res.send(movie)
});

app.post('/vidly.com/api/genres', (req, res)=> {
    const {error} = validatemovies(req.body);
    if (error)
        return res.status(400).send(error.details[0].message);

    const movie = {
        id: genres.length + 1,
        "genre" : req.body.genre
    };

    genres.push(movie)
    res.send(movie);
});

function validatemovies(movie){
    const schema = Joi.object({
        genre: Joi.string().min(3).required()
    });
    return schema.validate(movie);
}


app.put('/vidly.com/api/genres/:id', (req, res)=>{
    const movie = genres.find(m => m.id === parseInt(req.params.id));
    if (!movie)
        return res.status(404).send(" There is no movie by the id");
    const { error } = validatemovies(req.body);

    if(error)
        return res.status(400).send(error.details[0].message);

    movie.genre = req.body.genre;
    res.send(movie)

});


app.delete('/vidly.com/api/genres/:id', (req, res)=>{
    const movie = genres.find(m=> m.id === parseInt(req.params.id));

    if(!movie)
        return res.status(404).send("The course with the given ID was not found");
    
    const index = genres.indexOf(movie);
    genres.splice(index, 1);
    res.send(movie)

});

app.listen(port, ()=>{
    console.log(`The app is listening at the port ${port}`);
})