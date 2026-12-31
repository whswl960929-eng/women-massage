const fs=require('node:fs');fs.mkdirSync('dist',{recursive:true});for(const name of ["index.html","areas.html","program.html","guide.html","contact.html","daegu.html","gumi.html","gyeongsan.html","chilgok.html","board.html","notice.html","event.html","schedule.html","qa.html","reviews.html","tips.html","post-s0.html","post-s1.html","post-s2.html","post-s3.html","post-s4.html","post-s5.html","post-s6.html","journal.js","site.css","hero.jpg","robots.txt","site.js","sitemap.xml","404.html"])fs.copyFileSync(name,'dist/'+name);
// Rose icons
for (const icon of ["favicon-16x16.png","favicon-32x32.png","favicon-48x48.png","favicon-96x96.png","favicon-180x180.png","apple-touch-icon.png","favicon.ico","favicon.svg"]) fs.copyFileSync(icon,"dist/"+icon);
const icons="<meta name=\"theme-color\" content=\"#a62e55\"><link rel=\"icon\" type=\"image/png\" sizes=\"32x32\" href=\"/favicon-32x32.png?v=rose1\"><link rel=\"icon\" type=\"image/png\" sizes=\"96x96\" href=\"/favicon-96x96.png?v=rose1\"><link rel=\"apple-touch-icon\" sizes=\"180x180\" href=\"/apple-touch-icon.png?v=rose1\">";
for (const page of fs.readdirSync("dist").filter(p=>p.endsWith(".html"))){
 const path="dist/"+page; const html=fs.readFileSync(path,"utf8");
 fs.writeFileSync(path,html.includes("</head>")?html.replace("</head>",icons+"</head>"):html.replace("</title>","</title>"+icons));
}
