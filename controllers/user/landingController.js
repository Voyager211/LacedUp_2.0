
const loadLandingPage = async (req, res) => {
    try {
        return res.render ('user/landing');
    } catch (error) {
        console.log("Error loading the landing page: ", error.message);
        res.status(500).send("Server error");
    }
}



const pageNotFound = async (req, res) => {
    try {
        return res.render('error-404')
    } catch (error) {
        console.log("Some error occurred: ", error.message);
        res.status(500).send("Server error");
    }
}

module.exports = {
    loadLandingPage,
    pageNotFound
}