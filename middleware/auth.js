
const requireAuth = (req, res, next) => {
    if (!req.session.userId) {
        return res.redirect('/auth/login');
    }
    next();
};


const setUserLocals = (req, res, next) => {
    if (req.session.userId) {
        res.locals.currentUser = {
            id: req.session.userId,
            username: req.session.username
        };
        res.locals.isLoggedIn = true;
    } else {
        res.locals.currentUser = null;
        res.locals.isLoggedIn = false;
    }
    next();
};

module.exports = {
    requireAuth,
    setUserLocals
};
