const { getAllData, findId } = require("../services/customersServices")


async function getAllDataCustomers(req, res) {
    try {
        const dataResult = await getAllData()

        res.status(200).json(dataResult)

    } catch (error) {
        console.log(error)
    }
}


async function getDataById(req, res) {
  const id = req.params.id

  try {
    const dataId = await findId(id)

    res.status(200).json(dataId)
    
  } catch (error) {
    console.log(error)
  }
}


async function addData(req, res) {

    try {
        console.log("add data")
    } catch (error) {
        console.log(error)
    }
}


async function editData(req, res) {
    
    try {
        console.log("edit data")
    } catch (error) {
        console.log(error)
    }
}


async function deleteData(req, res) {
    
    try {
        console.log("delete data")
    } catch (error) {
        console.log(error)
    }
}


module.exports = {
    getAllDataCustomers,
    getDataById,
    addData,
    editData,
    deleteData
}