function check_login(req, res, next) {
    if (req.session.admin_id) {
        // console.log(req.session.admin_id)
        next()
    } else {
        res.redirect("/admin/login")
    }
}

module.exports = check_login;