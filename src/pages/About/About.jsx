import Footer from "../../components/Footer/Footer";
import Navbar from "../../components/Navbar/Navbar";
import './about.css'

export default function About() {
  return (
    <>
    <Navbar/>
      <div className="container-fluid about text-white">
        <div className="row justify-content-center align-items-center min-vh-100 flex-column">
          <h3 className="text-center fs-1 fw-bold">ABOUT COMPONENT</h3>
          <div className="star-about position-relative text-center">
              <i className="fa-solid fa-star text-white mb-3"></i>
          </div>
           <div className="row justify-content-center">
              <div className="col-md-5">Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization</div>
              <div className="col-md-5">Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization</div>
           </div>
          </div>
      </div>
    <Footer/>
    </>
  )
}
