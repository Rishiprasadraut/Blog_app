const express = require('express');
const path = require('path')
const mongoose = require('mongoose')
const cookieParser = require('cookie-parser')


const Blog = require('./models/blog')
const userRoute = require('./routes/user')
const blogRoute = require('./routes/blog')
const checkForAuthitcationCookie = require('./middlewares/authentication').checkForAuthitcationCookie


const app = express();
const port = 3000

mongoose.connect('mongodb://localhost:27017/RBlog').then((e) => console.log("MongoDB Connected"))


app.set('view engine', 'ejs')
app.set('views', path.resolve("./views"));


app.use(cookieParser())
app.use(express.urlencoded({ extended: false }))
app.use(checkForAuthitcationCookie('token'))
app.use(express.static(path.resolve("./public")))


app.get('/', async (req, res) => {
    const allBlogs = await Blog.find({});
    res.render('home', {
        user: req.user,
        blogs: allBlogs,
    });
})


app.use('/user', userRoute);
app.use('/blog', blogRoute);


app.listen(port, () => {
    console.log(`Server Started on port ${port}`)
})