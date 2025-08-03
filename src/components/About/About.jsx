import React from 'react'
import './About.css'
import about_img from '../../assets/about.png'
import play_icon from '../../assets/play-icon.png'

const About = ({setPlayState}) => {
  return (
    <div className='about'>
        <div className="about-left">
            <img src={about_img} alt='' className='about_img'/>
            <img src={play_icon} alt='' className='play_icon' onClick={()=> {setPlayState(true)}}/>
        </div>
        <div className="about-right">
            <h3>ABOUT UNIVERSITY</h3>
            <h2>Nurturing Tomorrow's Leaders Today</h2>
            <p>Embark on an educational pathway with Gowill the number music star in the universe Lorem ipsum dolor sit amet consectetur, adipisicing elit. Blanditiis placeat neque eius et tenetur perspiciatis?</p>
            <p>With extreme focus and passion learn from the best of the best in the tech World Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat sapiente sed aliquid minus</p>
            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Porro corporis vitae praesentium quisquam, cupiditate mollitia?</p>
        </div>
    </div>
  )
}

export default About