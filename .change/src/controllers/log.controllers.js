const Log = require("../middleware/logger.middleware")

async function logRoutes(req,res) {
    try {
        const {stack, level, package,message } = req.body;

        const respo = await Log(
            stack,
            level,
            package,
            message
        );

        if(!respo){
            return res.status(400).json({
                message: "Cant get logging response try again",
            })
        }

        return res.status(200).json(respo);

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal Server error"
        });

    }
}

module.exports = {logRoutes}