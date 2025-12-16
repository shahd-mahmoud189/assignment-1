import './footer.css'

export default function Footer() {
  return (
    <>
    <div className="container-fluid p-5 text-center bg-main text-white">
      <div className="row">
        <div className="col-md-4 py-5">
          <h3>LOCATION</h3>
          <p>2215 John Daniel Drive</p>
          <p>Clark, MO 65243</p>
        </div>
        <div className="col-md-4 py-5">
          <h3>AROUND THE WEB</h3>
            <div className="d-flex align-items-center justify-content-center gap-2">
              <div className='circle'>
              <i className='fa-brands fa-facebook'></i>
              </div>
              <div className="circle">
                <i className='fa-brands fa-twitter'></i>
              </div>
              <div className="circle">
                <i className='fa-brands fa-linkedin'></i>
              </div>
              <div className="circle">
                <i className='fa-solid fa-globe'></i>
              </div>
            </div>
        </div>
        <div className="col-md-4 py-5">
          <h3>ABOUT FREELANCER</h3>
          <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
        </div>
      </div>
    </div>
    <div className='bg-copy text-white text-center p-4'>Copyright © Your Website 2021</div>
    </>
  )
}
