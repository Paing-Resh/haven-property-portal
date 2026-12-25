import {app} from './server.js';
app.use((err,req,res,next)=>{console.error(err);res.status(500).json({error:'Unable to load properties'});});
app.listen(process.env.PORT||3001,()=>console.log('Property API listening on port '+(process.env.PORT||3001)));
