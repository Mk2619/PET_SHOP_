import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
            <img src={assets.Logo_final} alt="" />
            <p>A commitment to care. Our passion is to help pets live longer, healthier, and happier lives. We offer a curated selection of quality food, treats, toys, and accessories, ensuring every product meets our high standards for your furry, feathered, and scaled family members.</p>
            <div className="footer-social-icons">
              <a>
                <img src={assets.facebook_icon} alt="" />
                </a>
                <a href="https://www.instagram.com/petandco_banglore/" target="_blank" rel="noopener noreferrer">
                <img src={assets.Instagram_icon} alt="" />
                </a>

                <a>
                <img src={assets.linkedin_icon} alt="" />
                </a>
            </div>
        </div>
        <div className="footer-content-center">
            <h2>PET & CO</h2>
            <ul>
                <li>Home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy policy</li>
            </ul>
        </div>
        <div className="footer-content-right">
            <h2>GET IN TOUCH</h2>
            <ul>
                <li>+91 9008003096</li>
                <li>Petandco@contcatpetandco.com</li>
            </ul>
        </div>
      </div>
      <hr />
      <p>Dog Food | Dog Collars Leashes Harnesses | Cat Clothes | Cat Litter | Dog Raincoat | Dog Toys | Dog Beds | Veg Dog Food | Dog Biscuits Cookies | Cat Toys | Dog Grooming | Dog Carrier | Dogs Bones | Chews | Cat Collars Leashes Harnesses | Dog Shampoos & Conditioners | Cat Carriers | Travel Supplies | Dog Accessories | Dog Bowls Feeders | Dog Clothes | Dog Treats | Cat Accessories | Cat Litter Boxes | Cat Treats | Dog Leashes | Cat Beds Mats Tents | Cat Shampoo & Conditioners | Dog Fleas & Ticks | Dog Boots | Dog Training & Behaviour | Dog Sweaters | Dog Jackets Blanket | Cushions Shoes, Boots & Socks | Raincoats | Dog Skin & Coat Care | Skin Care Shampoos | Conditioners Bow-ties | Dog Toys | Dog Beds | Cat Sweaters & Hoodies | Furry & Plush Cat Beds | Cat Shampoos & Conditioners | Interactive Cat Toys | Catnip Toys | Clumping Cat Litter Deodorizers | Litter Fresheners Litter Boxes | Cat Toilets</p>
      <p className="footer-copyright">Copyright 2025 © Pet & CO - All Right Reserved.</p>
    </div>
  )
}

export default Footer
