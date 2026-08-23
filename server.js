import express from 'express'

const app = express();
const port = 3000;

//home route
app.get('/home', (req, res) => {
  res.send("WELCOME TO MY PAGE")
});

//contact Us route
app.get('/contact-us', (req, res) => {
  res.send("Contact Us")
});

//about us route
app.get('/', (req, res) => {
  res.send("About Us")
})

app. listen(port, () => {
  console.log(`Server is up and running on ${port}`)
})
