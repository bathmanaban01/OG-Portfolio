import React from 'react'
import './Contact.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import mail_icon from '../../assets/mail_icon.svg'
import location_icon from '../../assets/location_icon.svg'
import call_icon from '../../assets/call_icon.svg'


const Contact = () => {

const onSubmit = async (event) => {
event.preventDefault();

const formData = new FormData(event.target);
formData.append("access_key", "4b64f748-0752-4419-8b0f-7f874a9ebac8"); 

const object = Object.fromEntries(formData);
const json = JSON.stringify(object);

try {
    const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
    },
    body: json,
    });

    const result = await res.json();
    console.log(result);

    if (result.success) {
    alert("Email sent successfully!");
    event.target.reset();
    } else {
    alert("Failed to send email: " + result.message);
    }
} catch (error) {
    console.error("Error:", error);
    alert("Network error. Please try again later.");
}
};

    return (
    <div id='contect' className='Contact'>
        <div className="contect-titele">
            <h1>Contect Me</h1>
            <img src={theme_pattern} alt=""/>
        </div>
        <div className="contect-section">
            <div className="contect-left">
                <h1>Let's Talk</h1>
                <p>Feel free to reach out for collaborations, opportunities, or just to say hello — I'm always open to connecting!</p>
                <div className="contect-detelis">
                    <div className="contect-deteil">
                        <img src={mail_icon} alt='' /> <p>bathuseka01@gmail.com</p>
                    </div>
                    <div className="contect-deteil">
                        <img src={call_icon } alt=''/> <p>+91-9025440357</p>
                    </div>
                    <div className="contect-deteil">
                        <img src={location_icon} alt=''/><p>Krishnagiri, India</p>
                    </div>
                </div>
            </div>
            <form onSubmit={onSubmit} className="contect-right">
                <label htmlFor=''>Your Name</label>
                <input type='text' placeholder='Enter your name' name='name' />
                <label htmlFor=''>Your Email</label>
                <input type='Email' placeholder='Enter your Email' name='Email' />
                <label htmlFor=''>Write your message here</label>
                <textarea name='Message' rows='8' placeholder='Enter your Message'></textarea>
                <button type='submit' className='contect-submit'>Submit now</button>
            </form>
        </div>
    </div>
)
}

export default Contact