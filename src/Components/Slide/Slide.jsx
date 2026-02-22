import React from 'react'

function Slide() {
    return (
        <div id="carouselExampleIndicators" className="carousel slide mt-2">
            <div className="carousel-indicators">
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
            </div>
            <div className="carousel-inner">
                <div className="carousel-item active " >
                    <img src="https://i.pinimg.com/1200x/95/f9/16/95f916f0e120311e8c76893a412e3077.jpg" className="d-block w-100" alt="..." style={{height:"600px"}} />
                </div>
                <div className="carousel-item">
                    <img src="https://i.pinimg.com/1200x/81/04/09/8104098f36e1a72a360f4e0ae1f6af85.jpg" className="d-block w-100" alt="..." style={{height:"600px"}}/>
                </div>
                <div className="carousel-item">
                    <img src="https://i.pinimg.com/1200x/7a/e9/c2/7ae9c2c1b08863cdf8ba0114f6521dfd.jpg" className="d-block w-100" alt="..." style={{height:"600px"}}/>
                </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
        </div>
    )
}

export default Slide;
