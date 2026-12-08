const express = require("express")
const routes = express.Router()


const customerControllers = require("../controllers/cutomersControllers")
const transferControllers = require("../controllers/transferControllers")
const { route } = require("../app")


routes.get("/customers", customerControllers.getAllDataCustomers)
routes.get("/customers/:id", customerControllers.getDataById)
routes.post("/", customerControllers.addData)
routes.put("/", customerControllers.editData)
routes.delete("/", customerControllers.deleteData)


routes.post("/transfer", transferControllers.handleTransfer)


module.exports = routes