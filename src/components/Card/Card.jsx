import './card.css'

export default function Card(props) {  
  return (
    <>
      <div className="col-md-4 item" onClick={props.onClick}>
        <div className="position-relative overflow-hidden">
            <img src={props.img} alt="img" className='w-100 rounded-3' />
            <div className="layer position-absolute top-0 start-0 w-100 h-100 rounded-3 d-flex justify-content-center align-items-center">
                <i className='fa-solid fa-plus fa-6x text-white'></i>
            </div>
        </div>
      </div>
    </>
  )
}
