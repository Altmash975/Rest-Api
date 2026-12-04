const express = require('express');
const app = express();
const methodOverride = require('method-override');
const { v4: uuidv4 } = require('uuid');
const port = 3000;
const path = require('path');


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

let data = [
    { id: uuidv4(),
      'name': 'Altamash Khan',
      'content': 'I am a software engineer with a passion for building scalable web applications and working across the full stack.',
    },
    {
        id: uuidv4(),
        'name': 'John Doe',
        'content': 'I love to explore new technologies and contribute to open-source projects.',
    },
    {
        id: uuidv4(),
        'name': 'Jane Smith',
        'content': 'I am a front-end developer with a keen eye for design and user experience.',
    }
];

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

app.get('/posts', (req,res) =>{
    res.render('main.ejs', {data:data});
});

app.get('/posts/new', (req,res) =>{
    res.render('new.ejs');
});

app.post('/posts', (req,res) =>{
    let {name, content} = req.body;
    let newPost = {
        id: uuidv4(),
        name: name,
        content: content
    };
    data.push(newPost);
    res.redirect('/posts');
});


app.get('/posts/:id', (req,res) =>{
    let postId = req.params.id;
let post = data.find(p => p.id == postId);
res.render('post.ejs', {post: post});
});

app.get('/posts/:id/edits', (req,res) =>{
    let postId = req.params.id;
    let post = data.find(p => p.id== postId);
    res.render('edit.ejs', {post});
});

app.post('/posts/:id/edits', (req,res) =>{
    let postId = req.params.id;
    let post = data.find(p => p.id== postId);
    let {name, content} = req.body;
    post.name = name;
    post.content = content;
    res.redirect('/posts');
});

app.delete('/posts/:id/delete', (req,res) =>{
    let postId = req.params.id;
    let post = data.find(p => p.id== postId);
    data = data.filter(p => p.id != postId);
    res.redirect('/posts');
    });

