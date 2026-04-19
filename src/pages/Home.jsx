import React from 'react'
import '../CSS/Home.css'
import { useNavigate } from 'react-router-dom'
import menuItems from '../assets/food.js'
import ali from '../assets/ali.jfif'
import muttonbaryani from '../assets/MuttonBiryani.webp'
import ice from '../assets/ice-cee.jpg'

const Home = () => {
  const navigate=useNavigate();
  const handleBookTable=()=>{
    navigate("/booktable")
  }
  return (
    <>
    <div className='home-container'>
    <div className='home'>
      <h1>Traditional Dishes with a Modern Twist</h1>
    <div className='home-para'>
      <p>Har bite mein chhupa hota hai ek naya swaad.Swaad jo yaadon mein bas jaaye.Dil ka raasta pet se ho kar jaata hai</p>
    <button onClick={handleBookTable}>Book Table</button>
    </div>
    </div>
    </div>
    <h1 className='h1'>Our Food Recipe</h1>
    <div className='container'>
      <span>
        <img src={ali} alt="" />
      </span>
      <span>
        <h1>Flavors of Tradition</h1>
        <p>Every culture tells its story through food. From the rich spices of Pakistan curries to the delicate balance of Japanese sushi, traditional cuisine reflects a region’s history, values, and way of life.</p>
      </span>
    </div>
   
      <div className='container'>
      <span>
        <h1> The Royal Flavor of Mutton Biryani</h1>
        <p>Mutton Biryani is a rich and aromatic dish that blends tender, juicy pieces of mutton with long-grain basmati rice, infused with exotic spices and herbs..</p>
      </span>
      <span>
        <img src={muttonbaryani} alt="" />
      </span>
    </div>
    <div className='container'>
      <span>
        <img src={ice} alt="" />
      </span>
      <span>
        <h1>🍦 Ice Cream: Everyone’s Favorite Sweet Treat</h1>
        <p>Ice cream is a delicious frozen dessert loved by people of all ages around the world. Made from milk, cream, sugar, and flavorings, it comes in a wide variety of flavors like chocolate, vanilla, strawberry, and more exotic ones like matcha or mango. Whether served in a cone, a cup, or as part of a sundae, ice cream is the perfect way to cool down and satisfy your sweet tooth on a hot day.</p>
      </span>
    </div>
    
    <hr />

    </>
  )
}

export default Home