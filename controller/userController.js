const User = require('../model/user')

exports.displayLoginPage = ((req, res) => {
    res.render('login');
});

exports.registerNewUser = (async (req, res) => {
    res.render('register');
});

exports.createNewUser = ((req, res) => {
    const { username, password } = req.body
    try {
        // validate user input
        if (!username) return res.status(400).render('register', { field: 'username', message: 'Username is required!' })
        if (!password) return res.status(400).render('register', { field: 'password', message: 'Password is required!', username })
        // create user
        const user = new User({ username, password })
        user.save()
        // create session
        req.session.userId = user._id
        res.redirect('/login')
    } catch (e) {
        console.log(e)
        // res.status(400).render('user/register', { field: 'username', message: 'Server error' })
    }
});

exports.loginAuthTrue = ((req, res) => {
    res.redirect('/posts');
});