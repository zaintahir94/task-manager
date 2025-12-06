
const Task = require('../model/Task.js')
const asyncWrapper = require('../middleware/async.js')
const {createCustomError} = require('../errors/custom-error.js')

const getAllTasks =asyncWrapper (async (req, res) => {
    
        const tasks = await Task.find({});
        res.status(200).json({ status: 'success', data: { tasks, nbHits: tasks.length } })
   
})


const createTask = asyncWrapper (async (req, res) => {
    
        const create = await Task.create(req.body)
        res.status(200).json(create)
    
})

// const getTask = async (req, res) => {
//     try {
//         const { id } = req.params

//         const getTask = await Task.findById(id, req.body)
//         res.status(200).json(getTask)
//     } catch (error) {
//         res.status(500).json({ mes: error.mes })
//     }
// }

const getTask = asyncWrapper (async (req, res) => {
    

        const { id: taskID } = req.params
        const gettask = await Task.findOne({ _id: taskID })
        if (!gettask) {
            
            return next(createCustomError(`No Task Found of Id :${taskID}` ,404))
          
        }
        res.status(200).json(gettask)
   
})

const updateTask = asyncWrapper (async (req, res) => {
    
        const { id: taskID } = req.params

        const update = await Task.findOneAndUpdate({ _id: taskID, }, req.body, {
            new: truw,
            runValidators: true
        })
        if (!update) {
            return next(createCustomError(`No Task Found of Id :${taskID}` ,404))
          
        } res.status(200).json(update)
   
})

const deleteTask = async (req, res) => {

    try {
        const { id: taskID } = req.params
        const deletetask = await Task.findOneAndDelete({ _id: taskID });

        if (!deletetask) {
              return next(createCustomError(`No Task Found of Id :${taskID}` ,404))
          
        }
        res.status(200).json('deletd successfully')

    } catch (error) {
        res.status(500).json({ message: 'ok' })
    }

}


module.exports = {
    getAllTasks,
    createTask,
    getTask,
    updateTask,
    deleteTask
}