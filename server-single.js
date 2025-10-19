
const express = require('express');
const fs = require('fs');
const path = require('path');
const multer = require('multer');

const app = express();
app.use(express.json({ limit: '25mb' }));

const ROOT = __dirname;
app.use(express.static(ROOT));

app.head('/save', (req,res)=> res.sendStatus(200));

app.post('/save', (req,res)=>{
  try {
    const dataPath = path.join(ROOT, 'data.json');
    fs.writeFileSync(dataPath, JSON.stringify(req.body, null, 2), 'utf8');
    res.json({ ok:true, path:'data.json' });
  } catch (e) {
    res.status(500).json({ ok:false, error:String(e) });
  }
});

const storage = multer.diskStorage({
  destination: (req,file,cb)=> cb(null, ROOT),
  filename: (req,file,cb)=> {
    const ext = path.extname(file.originalname||'.jpg').toLowerCase() || '.jpg';
    const name = 'photo-' + Date.now() + '-' + Math.random().toString(36).slice(2) + ext;
    cb(null, name);
  }
});
const upload = multer({ storage });

app.post('/upload', upload.single('photo'), (req,res)=>{
  if (!req.file) return res.status(400).json({ ok:false });
  res.json({ ok:true, path: req.file.filename });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log('http://localhost:'+PORT));
