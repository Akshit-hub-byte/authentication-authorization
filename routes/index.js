import { Verify } from '../utils/verify.js';
import Auth from './auth.js';
import {  VerifyRole } from "../middleware/verify.js";

const Router = (server) => {
// home route with the get method and a handler
server.get("/", (req, res) => {
    try {
        res.status(200).json({
            status: "success",
            data: [],
            message: "Welcome to our API homepage!",
        });
    } catch (err) {
        res.status(500).json({
            status: "error",
            message: "Internal Server Error",
        });
    }
})

server.get("/user", Verify, (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Welcome to the your Dashboard!",
    });
});
server.get("/admin",  Verify, VerifyRole, (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Welcome to the Admin portal!",
    });
});
server.use('/auth', Auth);
};
export default Router;
