import Footer from "../../components/Footer/Footer";
import Navbar from "../../components/Navbar/Navbar";
import './contact.css'

export default function Contact() {
  return (
    <>
    <Navbar/>
      <div className="container py-4 mx-auto">
        <h3 className="fs-1 fw-bold color text-center">CONTACT SECTION</h3>
        <div className="star-contact position-relative text-center">
            <i className="fa-solid fa-star color mb-3"></i>
        </div>
        <form className="mx-auto w-50 p-5">
          <input type="text" className="form-control p-3 my-4 border-0 border-bottom border-2" placeholder="userName" />
          <input type="number" className="form-control p-3 my-4 border-0 border-bottom border-2" placeholder="userAge"/>
          <input type="email" className="form-control p-3 my-4 border-0 border-bottom border-2" placeholder="userEmail"/>
          <input type="password" className="form-control p-3 my-4 border-0 border-bottom border-2" placeholder="userPassword"/>
          <button className="p-2 border-0 rounded-3 text-white bg-btn mx-0" type="button">Send Message</button>
        </form>
      </div>
    <Footer/>
    </>
  )
}
