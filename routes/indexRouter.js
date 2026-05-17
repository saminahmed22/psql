const { Router } = require("express");
const indexRouter = Router();

const userController = require("../controllers/userController");

indexRouter.get("/", userController.usersListGet);

indexRouter.get("/new", userController.newUser);

indexRouter.post("/new", userController.saveUser);

indexRouter.get("/:search", userController.search);

indexRouter.get("/delete", userController.deleteAllUsers);

module.exports = indexRouter;
