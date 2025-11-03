// ROUTES FOR CONNECT 4 PROJECT ✅

module.exports = function (app, passport) {

  // AUTH CHECK MIDDLEWARE
  function isLoggedIn(req, res, next) {
    if (req.isAuthenticated()) return next();
    res.redirect('/login');
  }

  // HOME PAGE — no login required
  app.get('/', (req, res) => {
    res.render('index.ejs');
  });

  // GAME PAGE — login required
  app.get('/game', isLoggedIn, (req, res) => {
    res.render('game.ejs', { user: req.user });
  });

  // PROFILE (OPTIONAL FOR LATER STATS)
  app.get('/profile', isLoggedIn, (req, res) => {
    res.render('profile.ejs', { user: req.user });
  });

  // LOGOUT
  app.get('/logout', (req, res) => {
    req.logout(() => console.log('User logged out ✅'));
    res.redirect('/');
  });


  // AUTH ROUTES ===============================

  // LOGIN
  app.get('/login', (req, res) => {
    res.render('login.ejs', { message: req.flash('loginMessage') });
  });

  app.post('/login', passport.authenticate('local-login', {
    successRedirect: '/game',
    failureRedirect: '/login',
    failureFlash: true
  }));

  // SIGNUP
  app.get('/signup', (req, res) => {
    res.render('signup.ejs', { message: req.flash('signupMessage') });
  });

  app.post('/signup', passport.authenticate('local-signup', {
    successRedirect: '/game',
    failureRedirect: '/signup',
    failureFlash: true
  }));


  // OPTIONAL: UNLINK ACCOUNT
  app.get('/unlink/local', isLoggedIn, (req, res) => {
    let user = req.user;
    user.local.email = undefined;
    user.local.password = undefined;
    user.save(() => res.redirect('/'));
  });
};
