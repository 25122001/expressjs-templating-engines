const express = require('express');
const app = express();
const router = express.Router();
const path = require('path');

const { engine } = require('express-handlebars')

app.use(express.static(path.join(__dirname,'public')))

 app.engine('hbs',engine({ extname: '.hbs', defaultLayout: 'main' }))  // Note : This line is only for "hbs"  not for ejs,pug

app.set('view engine', 'ejs')  // Note : This line is only for ejs,pug,hbs  ===> we can set from the three engines ...






//---------------------------------------------> This is landing page <-------------------------------------------------//


router.get('/', (req, res) => {
    const courses = [
        "PHP",
        "Laravel",
        "Angular",
        "React",
        "Node.js",
    ]
    res.status(200).render('index',{
        docTitle: "Welcome to SANTHOSHcode",// this is document title name
        courses,
        path:'index',
        courseExists: courses.length > 0,
        pageIndex: true
    });
})


//---------------------------------------------> This is about page <-------------------------------------------------//



router.get('/about', (req, res) => {
    const courses = [
        "PHP",
        "Laravel",
        "Angular",
        "React",
        "Node.js",
    ]
    res.status(200).render('about',{
        active: 'about',   // this brings the about page
        docTitle:'About Page',
        courses,
        path:'about',
        courseExists: courses.length > 0,
        pageAbout: true
    })
})


/*

IN HTML : like this we do but here we run by engines

router.get('/about', (req, res) => {
res.status(200).sendFile(path.join(__dirname,'views','about.html'))})


*/





//---------------------------------------------> This is  " 404 not found "  Page <-------------------------------------------------//

router.use((req, res, next)=> {
    res.status(200).render('404', {
        docTitle: '404 Page not found',
        path:'404',
        page404: true
    })
})

app.use(router);



//---------------------------------------------> This is Listening port area <-------------------------------------------------//

app.listen(8000,() => {
    console.log('Running on 8000')
})