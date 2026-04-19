import chicken_biryani from '../assets/chicken-biryani.jpg'
import paneer from '../assets/Paneer.jpg'
import Mutton from '../assets/Mutton-Karahi.jfif'
import Beef from '../assets/Beef Nihari.jpg'
import seekh_kabab from '../assets/Seekh-Kebab.webp'
import chicken_karahi from '../assets/Chicken-Karahi.jpg'
import aloo_keema from '../assets/Aloo-Keema.jfif'
import daal_chawal from '../assets/Daal-Chawal.jpg'
import saag_paneer from '../assets/Saag-Paneer-.jpg'
import butter_chicken from '../assets/Butter-chicken.jfif'
import tandoori_chicken from '../assets/tandoori-chicken.jpg'
import fish_fry from '../assets/Fish-Fry.webp'
import shami_kebab from '../assets/Shami-Kebab.jpg'
import chicken_sandwich from '../assets/chicken-sandwich.jpg'
import club_sandwich from '../assets/Club-Sandwich.jfif'
import chicken_shawarma from '../assets/Chicken-Shawarma.jpg'
import zinger_burger from '../assets/Zinger-Burger.jfif'
import beef_burger from '../assets/Beef-Burgers.webp'
import pizza_margherita from '../assets/Pizza-Margherita.jfif'
import pepperoni_pizza from '../assets/Pepperoni-Pizza.jfif'
import vegetable_roll from '../assets/Vegetable-Roll.jfif'
import spring_roll from '../assets/Spring-Rolls.jpg'
import fries from '../assets/fries.jpg'
import chicken_nuggets from '../assets/ChickenNuggets.webp'
import chocolate_cake from '../assets/Chocolate-Cake.webp'
import gulab_jamun from '../assets/gulab-jamun.jpg'
import rasgulla from '../assets/Rasgulla.jpg'
import kheer from '../assets/Kheer.jpg'
import ice_cream from '../assets/ice-cream.jpg'
import cold_drink from '../assets/Cold-Drink.jpg'


const menuItems = [
  {
    name: 'Chicken Biryani',
    description: 'Spicy and flavorful rice with chicken',
    price: 'Rs. 350',
    image: chicken_biryani,
  },
  {
    name: 'Paneer Tikka',
    description: 'Grilled paneer with spices',
    price: 'Rs. 250',
    image: paneer,
  },
  {
    name: 'Mutton Karahi',
    description: 'Traditional mutton curry with tomatoes',
    price: 'Rs. 500',
    image:Mutton ,
  },
  {
    name: 'Beef Nihari',
    description: 'Slow-cooked beef stew',
    price: 'Rs. 480',
    image:  Beef,
  },
  {
    name: 'Seekh Kebab',
    description: 'Minced meat kebabs grilled to perfection',
    price: 'Rs. 300',
    image: seekh_kabab,
  },
  {
    name: 'Chicken Karahi',
    description: 'Spicy chicken cooked in wok',
    price: 'Rs. 400',
    image: chicken_karahi,
  },
  {
    name: 'Aloo Keema',
    description: 'Minced meat with potatoes',
    price: 'Rs. 280',
    image: aloo_keema,
  },
  {
    name: 'Daal Chawal',
    description: 'Lentils with rice',
    price: 'Rs. 180',
    image: daal_chawal,
  },
  {
    name: 'Palak Paneer',
    description: 'Spinach with cottage cheese',
    price: 'Rs. 260',
    image: saag_paneer,
  },
  {
    name: 'Butter Chicken',
    description: 'Rich and creamy chicken dish',
    price: 'Rs. 420',
    image: butter_chicken,
  },
  {
    name: 'Tandoori Chicken',
    description: 'Marinated grilled chicken',
    price: 'Rs. 350',
    image: tandoori_chicken,
  },
  {
    name: 'Fish Fry',
    description: 'Spicy fried fish',
    price: 'Rs. 300',
    image: fish_fry,
  },
  {
    name: 'Shami Kebab',
    description: 'Soft patties made of meat and lentils',
    price: 'Rs. 240',
    image: shami_kebab,
  },
  {
    name: 'Chicken Sandwich',
    description: 'Grilled sandwich with chicken filling',
    price: 'Rs. 150',
    image: chicken_sandwich,
  },
  {
    name: 'Club Sandwich',
    description: 'Triple layer sandwich with fries',
    price: 'Rs. 220',
    image: club_sandwich,
  },
  {
    name: 'Chicken Shawarma',
    description: 'Wrap with chicken and sauces',
    price: 'Rs. 180',
    image: chicken_shawarma,
  },
  {
    name: 'Zinger Burger',
    description: 'Crispy chicken burger',
    price: 'Rs. 350',
    image: zinger_burger,
  },
  {
    name: 'Beef Burger',
    description: 'Juicy beef patty with sauces',
    price: 'Rs. 300',
    image: beef_burger,
  },
  {
    name: 'Pizza Margherita',
    description: 'Classic pizza with cheese and tomato',
    price: 'Rs. 550',
    image: pizza_margherita,
  },
  {
    name: 'Pepperoni Pizza',
    description: 'Pizza with pepperoni toppings',
    price: 'Rs. 600',
    image: pepperoni_pizza,
  },
  {
    name: 'Vegetable Roll',
    description: 'Fried roll with veggie filling',
    price: 'Rs. 120',
    image: vegetable_roll,
  },
  {
    name: 'Spring Roll',
    description: 'Crispy rolls filled with chicken and veggies',
    price: 'Rs. 150',
    image: spring_roll,
  },
  {
    name: 'Fries',
    description: 'Crispy golden fries',
    price: 'Rs. 100',
    image: fries,
  },
  {
    name: 'Chicken Nuggets',
    description: 'Golden crispy nuggets',
    price: 'Rs. 180',
    image: chicken_nuggets,
  },
  {
    name: 'Chocolate Cake',
    description: 'Rich and moist chocolate dessert',
    price: 'Rs. 250',
    image: chocolate_cake,
  },
  {
    name: 'Gulab Jamun',
    description: 'Sweet deep-fried dessert',
    price: 'Rs. 100',
    image: gulab_jamun,
  },
  {
    name: 'Rasgulla',
    description: 'Soft milk-based sweet',
    price: 'Rs. 100',
    image: rasgulla,
  },
  {
    name: 'Kheer',
    description: 'Rice pudding with milk and dry fruits',
    price: 'Rs. 120',
    image: kheer,
  },
  {
    name: 'Ice Cream',
    description: 'Flavored frozen dessert',
    price: 'Rs. 150',
    image: ice_cream,
  },
  {
    name: 'Cold Drink',
    description: 'Chilled soft drink',
    price: 'Rs. 80',
    image: cold_drink,
  },
];

export default menuItems;
