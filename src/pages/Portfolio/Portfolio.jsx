import Footer from "../../components/Footer/Footer";
import Navbar from "../../components/Navbar/Navbar";
import './portfolio.css'
import img1 from '../../assets/imgi_1_poert1.png'
import img2 from '../../assets/imgi_2_port2.png'
import img3 from '../../assets/imgi_3_port3.png'
import Card from "../../components/Card/Card";
import { useState } from "react";

export default function Portfolio() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <>
    <Navbar/>
      <div className="container py-4">
        <h3 className="fs-1 fw-bold color text-center">PORTFOLIO COMPONENT</h3>
        <div className="star-contact position-relative text-center">
            <i className="fa-solid fa-star color mb-3"></i>
        </div>
        <div className="row g-5">
          <Card img={img1} onClick={() => setSelectedImage(img1)}/>
          <Card img={img2} onClick={() => setSelectedImage(img2)}/>
          <Card img={img3} onClick={() => setSelectedImage(img3)}/>
          <Card img={img1} onClick={() => setSelectedImage(img1)}/>
          <Card img={img2} onClick={() => setSelectedImage(img2)}/>
          <Card img={img3} onClick={() => setSelectedImage(img3)}/>
        </div>
      </div>
    <Footer/>

    {selectedImage && (
        <div className="top-0 start-0 w-100 h-100 position-absolute bg-primary bg-opacity-25 d-flex justify-content-center align-items-center position-fixed" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} alt="image" className="img-layer" onClick={(e) => e.stopPropagation()} />
        </div>
    )}
    </>
  )
}
