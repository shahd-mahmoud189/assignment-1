import Footer from "../../components/Footer/Footer";
import Navbar from "../../components/Navbar/Navbar";
import avatar from '../../assets/imgi_1_avataaars.svg'
import './home.css'

export default function Home() {
  return (
    <>
    <Navbar/>
      <div className="d-flex align-items-center justify-content-center flex-column home pt-5 min-vh-100">
        <img src={avatar} alt="avatar" className="home-img mb-5" />
        <h2 className="fs-1 fw-bold text-white mb-4">START FRAMEWORK</h2>
        <div className="star position-relative">
            <i className="fa-solid fa-star text-white mb-3"></i>
        </div>
        <p className="text-white ">Graphic Artist - Web Designer - Illustrator</p>
      </div>
    <Footer/>
    </>
  )
}
