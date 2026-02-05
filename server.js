const express = require("express")

const app = express()

app.get("/greetings/:username", (req, res)=>{
    const userName =  req.params.username 
    res.send(`Greetings! ${userName}`)})
app.listen(3000, ()=>  console.log("the server is running on port 3000"))


app.get("/roll/:diceNumber", (req, res)=>{
    const diceNumber = Number(req.params.diceNumber)
    if (Number.isInteger(diceNumber)){
        const outcome = Math.floor(Math.random()*diceNumber)
        res.send(`You rolled a ${outcome}`)}
    else {
        res.send(`You must specify a number.`)}
    })
    


    app.get("/collectibles/:collectID", (req, res)=>{
          const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];
    const index = Number(req.params.collectID)
    const item = collectibles[index]
    if (index < 0 || index >= collectibles.length) {
        res.send(`his item is not yet in stock. Check back soon!”`)
    }
   else res.send(`so you want the ${item.name}? For ${item.price} it can be yours`);
    })
    


app.get('/shoes', (req, res) => {
      const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
  ];
let filterShoe = shoes
const minPrice = Number(req.query.minPrice)
const maxPrice = Number(req.query.maxPrice)
const type = req.query.type

if (minPrice !== undefined && !Number.isNaN(minPrice)){
    filterShoe = filterShoe.filter(shoe => shoe.price >= minPrice)
}
if (maxPrice !== undefined && !Number.isNaN(maxPrice)){
    filterShoe = filterShoe.filter(shoe => shoe.price <= maxPrice)
} 
if (type!== undefined) {
    filterShoe = filterShoe.filter(shoe => shoe.type === type);
  }


res.json(filterShoe);
})





app.listen(3000, ()=>  console.log("the server is running on port 3000"))