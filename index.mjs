import express from 'express';
const planets = (await import('npm-solarsystem')).default;

const app = express();
app.set("view engine", "ejs");
app.use(express.static("public"));

//routes
//root route
app.get('/', async (req, res) => {
   let randomImageResponse = await fetch('https://pixabay.com/api/?key=20426927-497d14db9c234faf7d0df8317&per_page=50&orientation=horizontal&q=solar%20system');
   let randomImageData = await randomImageResponse.json();

   let index = Math.floor(Math.random() * randomImageData.hits.length);
   let randomImageURL = randomImageData.hits[index].webformatURL;

   res.render('home.ejs', { image: randomImageURL });
});


app.get('/planetInfo', (req, res) => {
   let planet = req.query.planet;

   let planetInfo = planets[`get${planet}`]();
   res.render('planet.ejs', {planetInfo, planet})
});

app.get('/apod', async (req, res) => {
   let nasaPodResponse = await fetch(`https://api.nasa.gov/planetary/apod?api_key=9mUzIkhlZCZaOoMfspg7jMmwZCZ4LiRHtkgkambD`);
   let nasaPodData = await nasaPodResponse.json();

   res.render('nasaPod.ejs', { image: nasaPodData.url, nasaPodData });
});

app.get('/asteroids', (req, res) => {
   let asteroidsInfo = planets.getAsteroids();
   res.render('spaceObjects.ejs', {
      title: 'Asteroids',
      objectInfo: asteroidsInfo
   });
});

app.get('/comets', (req, res) => {
   let cometsInfo = planets.getComets();
   res.render('spaceObjects.ejs', {
      title: 'Comets',
      objectInfo: cometsInfo
   });
});



// });

// app.get('/mercury', (req, res) => {
//    let mercuryInfo = planets.getMercury();
//    console.log(mercuryInfo);
//    res.render('mercury.ejs', {mercuryInfo})
// });


app.listen(3000, () => {
   console.log('server started');
});
