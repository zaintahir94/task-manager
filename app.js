const dotenv = require('dotenv')
dotenv.config();
var cors = require('cors')
const express = require('express');
const app = express();
const connectDb = require('./db/connect.js')
const tasks = require('./routes/tasks');
const controller = require('./controller/tasks.js');
const notFound = require('./middleware/not-found.js')
const errorHandlingMiddlewear = require('./middleware/error-handling.js');


app.use(cors())                                
app.use(express.json())
app.use('/api/v1/tasks', tasks)

app.use(notFound)
app.use(errorHandlingMiddlewear)
connectDb();
const port = 3000;

app.listen(port,console.log(`Server is listnig ${port}`))



// mongoose.connect('mongodb+srv://tzain410_db_user:zain1234@task-manager.4uuvugu.mongodb.net/?appName=task-manager',{
//   useNewUrlParser: true,
//   useCreateIndex: true,
//   useFindAndModify: false,
//   useUnifiedTopology: true,

// }).then(() =>{
//     console.log('connected')
//   }).catch((error) =>{
//     console.log(error)
//   })


// Poimandres


