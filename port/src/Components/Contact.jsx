import "./Contact.css";
import Navbar from "./Navbar";

function Contact() {

  const sendMessage = () => {
    alert("Your Message Has Been Sent Successfully!");
  };

  return (
    <div className="contact-container">
       <Navbar />
      <h1 className="contact-title">
        Contact <span>Me</span>
      </h1>

      <div className="contact-box">

        <input type="text" placeholder="Enter Your Name" />

        <input type="email" placeholder="Enter Your Email" />

        <input type="text" placeholder="Enter Subject" />

        <textarea
          rows="6"
          placeholder="Enter Your Message"
        ></textarea>

        <button onClick={sendMessage}>
          Send Message
        </button>

      </div>

    </div>
  );
}

export default Contact;