import express from 'express';
const app = express();

const PORT = process.env.PORT || 3000;
let posts = [];

app.set ('view engine', 'ejs');

//static files 

app.use(express.static('public'));

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.render('index', { title: 'Home Page', posts: posts });
});
app.get("/posts/:id/edit", (req, res) => {
    const id = Number(req.params.id);
    const post = posts.find(post => post.id === id);

    res.render("edit", { post });
});
app.get("/about", (req, res) => {
    res.render("about");
});

app.get("/contact", (req, res) => {
    res.render("contact");
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

app.post("/", (req, res) => {
    const { title, content } = req.body;
    const newPost = { 
        id: Date.now(),
        title,
        content
    };
    posts.push(newPost);
    res.redirect('/');
});
app.post("/posts/:id/delete", (req, res) => {
    const id = Number(req.params.id);

    posts = posts.filter(post => post.id !== id);

    res.redirect("/");
});
app.post("/posts/:id/edit", (req, res) => {
    const id = Number(req.params.id);

    const post = posts.find(post => post.id === id);

    post.title = req.body.title;
    post.content = req.body.content;

    res.redirect("/");
});

