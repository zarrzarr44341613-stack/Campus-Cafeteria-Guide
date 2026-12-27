require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const path = require('path');
const Cafeteria = require('./models/Cafeteria');
const Menu = require('./models/Menu');
const authRoutes = require('./routes/auth');
const app = express();
const PORT = process.env.PORT || 3000;
app.set('view engine','ejs'); app.set('views',path.join(__dirname,'views'));
app.use(express.static(path.join(__dirname,'public')));
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(session({secret:process.env.SESSION_SECRET || 'development-only-change-me',resave:false,saveUninitialized:false,cookie:{httpOnly:true,sameSite:'lax',maxAge:1000*60*60*2}}));
app.use((req,res,next)=>{res.locals.currentUser=req.session.user||null;next();});
function requireLogin(req,res,next){if(!req.session.user)return res.redirect('/login');next();}
function requireAdmin(req,res,next){if(!req.session.user)return res.redirect('/login');if(req.session.user.role !== 'admin')return res.status(403).send('Admin access only.');next();}
app.use(authRoutes);
app.get('/',(req,res)=>res.render('home'));
app.get('/about',(req,res)=>res.render('about'));
app.get('/cafeterias',async(req,res)=>{try{const items=await Cafeteria.find().sort({name:1});res.render('cafeterias',{dbCafeterias:items});}catch(e){console.error(e);res.render('cafeterias',{dbCafeterias:[]});}});
app.get('/menu',async(req,res)=>{try{const dbMenu=await Menu.find().populate('cafeteria').sort({name:1});res.render('menu',{dbMenu});}catch(e){console.error(e);res.render('menu',{dbMenu:[]});}});
app.get('/campus-map',(req,res)=>res.render('campus-map'));
app.get('/reviews',(req,res)=>res.render('reviews'));
app.get('/contact',(req,res)=>res.render('contact'));
app.get('/admin',requireAdmin,async(req,res)=>{const [cafeterias,menu]=await Promise.all([Cafeteria.find().sort({createdAt:-1}),Menu.find().populate('cafeteria').sort({createdAt:-1})]);res.render('admin',{cafeterias,menu,message:req.query.message||''});});
// Cafeteria CRUD
app.post('/cafeterias',requireAdmin,async(req,res)=>{try{const {name,description,location,openingHours,image}=req.body;if(!name?.trim())return res.status(400).send('Cafeteria name is required.');await Cafeteria.create({name,description,location,openingHours,image});res.redirect('/admin?message=Cafeteria%20added');}catch(e){console.error(e);res.status(400).send('Could not add cafeteria. Check the form.');}});
app.post('/cafeterias/:id/update',requireAdmin,async(req,res)=>{try{await Cafeteria.findByIdAndUpdate(req.params.id,{$set:{name:req.body.name,description:req.body.description,location:req.body.location,openingHours:req.body.openingHours,image:req.body.image}},{runValidators:true});res.redirect('/admin?message=Cafeteria%20updated');}catch(e){console.error(e);res.status(400).send('Could not update cafeteria.');}});
app.post('/cafeterias/:id/delete',requireAdmin,async(req,res)=>{try{await Menu.deleteMany({cafeteria:req.params.id});await Cafeteria.findByIdAndDelete(req.params.id);res.redirect('/admin?message=Cafeteria%20deleted');}catch(e){console.error(e);res.status(400).send('Could not delete cafeteria.');}});
// Menu CRUD
app.post('/menu',requireAdmin,async(req,res)=>{try{const {name,category,description,price,cafeteria}=req.body;if(!name?.trim()||price===''||Number(price)<0||!cafeteria)return res.status(400).send('Complete all required menu fields.');await Menu.create({name,category,description,price:Number(price),cafeteria});res.redirect('/admin?message=Menu%20item%20added');}catch(e){console.error(e);res.status(400).send('Could not add menu item.');}});
app.post('/menu/:id/update',requireAdmin,async(req,res)=>{try{await Menu.findByIdAndUpdate(req.params.id,{$set:{name:req.body.name,category:req.body.category,description:req.body.description,price:Number(req.body.price),cafeteria:req.body.cafeteria}},{runValidators:true});res.redirect('/admin?message=Menu%20item%20updated');}catch(e){console.error(e);res.status(400).send('Could not update menu item.');}});
app.post('/menu/:id/delete',requireAdmin,async(req,res)=>{try{await Menu.findByIdAndDelete(req.params.id);res.redirect('/admin?message=Menu%20item%20deleted');}catch(e){console.error(e);res.status(400).send('Could not delete menu item.');}});
app.use((req,res)=>res.status(404).send('Page not found'));
async function start(){try{await mongoose.connect(process.env.MONGODB_URI||'mongodb://127.0.0.1:27017/campus_cafeteria_guide');console.log('MongoDB connected');app.listen(PORT,()=>console.log(`Server running at http://localhost:${PORT}`));}catch(err){console.error('MongoDB connection failed:',err.message);console.error('Check that MongoDB is running and MONGODB_URI is correct.');process.exit(1);}}
start();
