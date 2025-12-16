import Footer from "../../components/Footer/Footer";
import Navbar from "../../components/Navbar/Navbar";

export default function NotFound() {
  return (
    <>
    <Navbar/>
      <div className="d-flex align-items-center justify-content-center vh-100">
        <p className="fw-bold fs-1">Page not found.</p>
      </div>
    <Footer/>
    </>
  )
}
