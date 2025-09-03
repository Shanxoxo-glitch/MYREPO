const express=require('express');
const app=express();
const path=require('path');
const fs=require('fs');//file reader
//parsing without body parser
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")));
app.get("/",(req,res)=>{
  fs.readdir(`./files`,function(err,files){
      if(err) throw err;
      res.render("index",{files:files});
  })
});
app.get("/files/:filename",(req,res)=>{
  fs.readFile(`./files/${req.params.filename}`, "utf-8", function(err, filedata){
   
    res.render("show",{filename:req.params.filename, filedata:filedata});
  });
});
app.get("/dlt/:filename",(req,res)=>{
  fs.unlink(`./files/${req.params.filename}`, function(err){
    if(err) throw err;
    res.redirect("/");
  });
});
app.get("/edit/:filename",(req,res)=>{
  fs.readFile(`./files/${req.params.filename}`, "utf-8", function(err, filedata){
    if(err) throw err;
    res.render("edit",{filename:req.params.filename, filedata:filedata});
  });
});
app.post("/edit/:filename",(req,res)=>{
  const oldPath = `./files/${req.params.filename}`;
  const newFileName = req.body["newtitle"].split(" ").join("") + ".txt";
  const newPath = `./files/${newFileName}`;
  const newContent = req.body["newdetails"];

  fs.rename(oldPath, newPath, function(err){
    if(err) throw err;

    fs.writeFile(newPath, newContent, function(err) {
      if(err) throw err;
    });
  });
  res.redirect("/");
});
app.post("/create",(req,res)=>{
  const filename=req.body.title.split(" ").join("");
  fs.writeFile(
        `./files/${filename}.txt`,
        req.body.details,
        function(err) {
          if(err) throw err;
          
        }
    );
    res.redirect("/");
});
app.listen(3000);