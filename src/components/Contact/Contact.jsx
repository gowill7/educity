import React from 'react'
import './Contact.css'
import msg_icon from '../../assets/msg-icon.png'
import mail_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import location_icon from '../../assets/location-icon.png'
import white_arrow from '../../assets/white-arrow.png'

const Contact = () => {

    const [result, setResult] = React.useState("");
    const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "17575170-2656-45c4-8c17-97312830a1da");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <div className='contact'>
        <div className='contact-col'>
            <h3>Send us a message <img src={msg_icon} alt="" /></h3>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsam aliquid esse ipsum est cupiditate blanditiis consequatur fugit maiores culpa atque.</p>
            <ul>
                <li><img src={msg_icon} alt="message icon" /> Contact@Gowill.dev</li>
                <li><img src={mail_icon} alt="mail icon" /> Contact@Gowill.dev</li>
                <li><img src={phone_icon} alt="phone icon" /> +2348152670747</li>
                <li><img src={location_icon} alt="location icon" /> <br/> 29 owkward street New York, USA</li>
            </ul>
        </div>
        <div className='contact-col'>
          <form onSubmit={onSubmit}>
            <label>Your Name</label>
            <input type='text' name='name' placeholder='Enter your name' required></input>
            <label>Phone Number</label>
            <input type="tel" name="phone" placeholder="Enter Your Mobile Number" required/>
            <label>Write Your Feedback To Gowill Here</label>
            <textarea name="message" rows="6" placeholder='Enter Your Message' required></textarea>
            <button type='submit' className='btn dark-btn'>Submit Now <img src={white_arrow} alt="arrow right" /></button>
          </form>
          <span>{result}</span>
        </div>
    </div>
  )
}

export default Contact