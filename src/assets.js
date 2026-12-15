import seafoodPaella from './assets/paella-fruits-de-mer.png'
import houseBurger from './assets/burger-maison.png'
import grilledMeat from './assets/grillades.jpg'
import pizza from './assets/pizza.jpg'
import pasta from './assets/pates.jpg'
import creamyPasta from './assets/pates-tomate.jpg'
import salad from './assets/salade.jpg'
import grilledBurger from './assets/burger-grille.jpg'
import doubleBurger from './assets/burger-double.jpg'
import margheritaPizza from './assets/pizza-margherita.jpg'
import chickenPizza from './assets/pizza-gourmande.jpg'
import ramen from './assets/ramen.jpg'
import sushi from './assets/sushi.jpg'
import greenSalad from './assets/salade-verte.jpg'
import composedSalad from './assets/salade-composee.jpg'
import iceCream from './assets/dessert-glace.jpg'
import pancakes from './assets/donuts.jpg'
import bbqRibs from './assets/grillade-bbq.jpg'
import couscous from './assets/couscous-legumes.jpg'
import orangeJuice from './assets/jus-orange.jpg'
import lemonade from './assets/citronnade.jpg'
import stripe_logo from './assets/stripe_logo.png'

export const categoryItem = [
    {
        category_title: "All",
    },
    {
        category_title: "Tacos",
    },
    {
        category_title: "Raghif Libanais",
    },
    {
        category_title: "Burger",
    },
    {
        category_title: "Supplement",
    },
]

export const assets = {
    stripe_logo,
}

export const product = [
    {
        _id: "tacos-escalope",
        name: "Tacos Escalope",
        description: "Escalope tendre enrobée de sauce maison.",
        price: 450,
        image: grilledMeat,
        category: "Tacos",
    },
    {
        _id: "tacos-chawarma",
        name: "Tacos Chawarma",
        description: "Chawarma généreux avec sauce fromagère.",
        price: 450,
        image: grilledMeat,
        category: "Tacos",
    },
    {
        _id: "tacos-mexicain",
        name: "Tacos Mexicain",
        description: "Viande épicée aux saveurs mexicaines.",
        price: 500,
        image: grilledMeat,
        category: "Tacos",
    },
    {
        _id: "tacos-viande-hachee",
        name: "Tacos Viande Hachée",
        description: "Tacos garni de viande hachée savoureuse.",
        price: 550,
        image: grilledMeat,
        category: "Tacos",
    },
    {
        _id: "tacos-kebab",
        name: "Tacos Kebab",
        description: "Tacos généreux garni de kebab.",
        price: 500,
        image: grilledMeat,
        category: "Tacos",
    },
    {
        _id: "tacos-mix",
        name: "Tacos Mix",
        description: "Le meilleur assortiment de viandes.",
        price: 500,
        image: grilledMeat,
        category: "Tacos",
    },
    {
        _id: "tacos-trois-fromages",
        name: "Tacos 3 Fromages",
        description: "Escalope et sauce 3 fromages fondants.",
        price: 600,
        image: creamyPasta,
        category: "Tacos",
    },
    {
        _id: "raghif-escalope",
        name: "Raghif Libanais Escalope",
        description: "Raghif libanais garni d'escalope.",
        price: 350,
        image: pasta,
        category: "Raghif Libanais",
    },
    {
        _id: "raghif-chawarma",
        name: "Raghif Libanais Chawarma",
        description: "Raghif libanais garni de chawarma.",
        price: 350,
        image: pasta,
        category: "Raghif Libanais",
    },
    {
        _id: "raghif-mexicain",
        name: "Raghif Libanais Mexicain",
        description: "Raghif libanais aux saveurs mexicaines.",
        price: 350,
        image: pasta,
        category: "Raghif Libanais",
    },
    {
        _id: "raghif-kebab",
        name: "Raghif Libanais Kebab",
        description: "Raghif libanais garni de kebab.",
        price: 350,
        image: pasta,
        category: "Raghif Libanais",
    },
    {
        _id: "raghif-trois-fromages",
        name: "Raghif 3 Fromages",
        description: "Raghif libanais aux trois fromages.",
        price: 500,
        image: pasta,
        category: "Raghif Libanais",
    },
    {
        _id: "burger-chicken",
        name: "Chicken Burger",
        description: "Burger au poulet croustillant.",
        price: 300,
        image: grilledBurger,
        category: "Burger",
    },
    {
        _id: "burger-double-chicken",
        name: "Double Chicken",
        description: "Double burger au poulet.",
        price: 350,
        image: doubleBurger,
        category: "Burger",
    },
    {
        _id: "burger-beef",
        name: "Beef Burger",
        description: "Burger au boeuf grillé.",
        price: 400,
        image: houseBurger,
        category: "Burger",
    },
    {
        _id: "burger-double-beef",
        name: "Double Beef",
        description: "Double burger au boeuf.",
        price: 550,
        image: doubleBurger,
        category: "Burger",
    },
    {
        _id: "burger-crazy",
        name: "Crazy Burger",
        description: "Burger gourmand à la sauce maison.",
        price: 500,
        image: grilledBurger,
        category: "Burger",
    },
    {
        _id: "burger-supreme",
        name: "Supreme Burger",
        description: "Le burger généreux signé El Bistro 24.",
        price: 700,
        image: houseBurger,
        category: "Burger",
    },
    {
        _id: "supplement-fromage",
        name: "Fromage",
        description: "Supplément fromage.",
        image: pasta,
        category: "Supplement",
    },
    {
        _id: "supplement-gruyere",
        name: "Gruyère",
        description: "Supplément gruyère.",
        image: pasta,
        category: "Supplement",
    },
    {
        _id: "supplement-camembert",
        name: "Camembert",
        description: "Supplément camembert.",
        image: pasta,
        category: "Supplement",
    },
    {
        _id: "supplement-sauce-fromagere",
        name: "Sauce Fromagère",
        description: "Sauce fromagère en supplément.",
        image: pasta,
        category: "Supplement",
    },
    {
        _id: "supplement-algerienne",
        name: "Sauce Algerienne",
        description: "Sauce algérienne en supplément.",
        image: pasta,
        category: "Supplement",
    },
    {
        _id: "supplement-frite",
        name: "Frite",
        description: "Frite petite ou grande.",
        image: pasta,
        category: "Supplement",
    },
]
