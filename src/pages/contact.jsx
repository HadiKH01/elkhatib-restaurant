


function Contact(){

    return(
        <div className="contact">
            <h1 className="contact__title">Get in Touch</h1>
            <form className="contact-form">
                <div className="full-name">
                    <span className="name">Full Name</span>
                    <input type="text" placeholder="Enter Your Full Name" className="contact-form__input" />
                </div>
                <div className="full-email">
                    <span className="email">Email Address</span>
                    <input type="text" placeholder="Enter Your Email" className="contact-form__input" />
                </div>
                <div className="full-message">
                    <span className="message">Message</span>
                    <input type="text" placeholder="Enter Your Message" className="contact-form__input" />
                </div>
                <button className="contact-form__btn">Send Message</button>
            </form>
        </div>
    )
}
export default Contact;