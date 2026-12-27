const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const router = express.Router();
router.get('/login', (req,res)=>res.render('login',{error:null}));
router.post('/login', async (req,res)=>{
  try { const email=(req.body.email||'').trim().toLowerCase(); const user=await User.findOne({email});
    if(!user || !(await bcrypt.compare(req.body.password||'',user.password))) return res.status(401).render('login',{error:'Email or password is incorrect.'});
    req.session.user={id:user._id,name:user.name,email:user.email,role:user.role}; res.redirect(user.role === 'admin' ? '/admin' : '/');
  } catch(e){ console.error(e); res.status(500).render('login',{error:'Unable to sign in. Please try again.'}); }
});
router.get('/register',(req,res)=>res.render('register',{error:null}));
router.post('/register',async(req,res)=>{
  try { const name=(req.body.name||'').trim(), email=(req.body.email||'').trim().toLowerCase(), password=req.body.password||'';
    if(!name || !email || password.length<8) return res.status(400).render('register',{error:'Enter your name, email, and a password of at least 8 characters.'});
    const exists=await User.findOne({email}); if(exists) return res.status(409).render('register',{error:'This email is already registered.'});
    const hash=await bcrypt.hash(password,12); const role = process.env.ADMIN_EMAIL && email === process.env.ADMIN_EMAIL.trim().toLowerCase() ? 'admin' : 'user';
    const user=await User.create({name,email,password:hash,role});
    req.session.user={id:user._id,name:user.name,email:user.email,role:user.role}; res.redirect(user.role === 'admin' ? '/admin' : '/');
  } catch(e){ console.error(e); res.status(500).render('register',{error:'Could not create account. Check your details and try again.'}); }
});
router.post('/logout',(req,res)=>req.session.destroy(()=>res.redirect('/')));
module.exports=router;
