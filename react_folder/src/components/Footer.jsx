import React from 'react'
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa6";



const Footer = () => {
  return (
    <>
    <div class="container">
  <footer class="d-flex flex-wrap justify-content-between align-items-center py-3 my-4 border-top">
    <div class="col-md-4 d-flex align-items-center">
      <a href="/" class="mb-3 me-2 mb-md-0 text-body-secondary text-decoration-none lh-1">
        <img src="images/title.jpg" width="40" height="40" alt='logo'></img>
      </a>
      <span class="mb-3 mb-md-0 text-body-secondary">© 2025 Company, Inc</span>
    </div>

    <ul class="nav col-md-4 justify-content-end list-unstyled d-flex">
      <li class="ms-3"><a class="text-body-secondary" href="https://www.facebook.com/profile.php?id=100036982987882"  ><FaFacebook style={{width: '25px',height: '25px'}}  /></a></li>
      <li class="ms-3"><a class="text-body-secondary" href="https://www.instagram.com/iamprakashwhat/"><FaInstagram style={{width: '25px',height: '25px'}}   /></a></li>
      <li class="ms-3"><a class="text-body-secondary" href="#"><FaTiktok style={{width: '25px',height: '25px'}}  /></a></li>
    </ul>
  </footer>
</div>
    </>
  )
}

export default Footer