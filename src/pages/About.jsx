import React from 'react'
import team_photo from "../assets/team_photo.webp"
import '../CSS/About.css'

const About = () => {
  return (
    <>
    <div className='about'>
      <h1>About</h1>
      <p>Food is an essential part of life that goes beyond just satisfying hunger—it nourishes the body, fuels the mind, and brings people together. Across the globe, every culture has its own unique dishes, ingredients, and cooking styles that reflect its history and way of life. From the rich and spicy flavors of South Asian cuisine to the delicate and balanced tastes of Japanese dishes, food tells a story. It can be a form of celebration, comfort, or even art. Whether it's a home-cooked meal shared with family, street food enjoyed on a busy day, or a fine dining experience, food creates moments of joy and connection. In today’s fast-paced world, the love for food continues to grow, inspiring creativity, fusion, and appreciation for diverse culinary traditions. Food is not just about taste—it’s about culture, emotion, and experience.</p>
    </div>
      <div className='container'>
      <span>
        <img src={team_photo} alt="" />
      </span>
      <span>
        <h1> OUR TEAM OF RESTURANT</h1>
        <p>At the heart of our restaurant is a passionate and dedicated team that works together to create an exceptional dining experience. From our talented chefs who craft each dish with care, to our friendly servers who make every guest feel welcome, everyone plays a vital role. We believe in teamwork, quality, and hospitality, and our staff is committed to making sure every visit is memorable. With a shared love for food and service, our team is what makes our restaurant truly special.</p>
      </span>
    </div>

    </>
  )
}

export default About