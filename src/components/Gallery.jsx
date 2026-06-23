import { useState } from "react";

function Gallery() {
  const images = [
    "/img/prueba.jpeg",
    "/img/fondo.jpeg",
    "/img/prueba.jpeg"
  ];

  const [index, setIndex] = useState(0);

  const prev = () => {
    setIndex((index - 1 + images.length) % images.length);
  };

  const next = () => {
    setIndex((index + 1) % images.length);
  };

  const getPrev = () => images[(index - 1 + images.length) % images.length];
  const getNext = () => images[(index + 1) % images.length];

  return (
    <section className="py-5 text-center">
      <div className="container">
        
        <h2 style={{ color: "#7E6A8C", marginBottom: "40px", marginTop: "150px" }}>
          Consultorio
        </h2>

        <div className="carousel-custom">

            {/* 🔥 Flecha izquierda */}
            <button className="arrow left-arrow" onClick={prev}>
              ❮
            </button>

            {/* imagen izquierda */}
            <img src={getPrev()} className="side-img left" onClick={prev} />

            {/* imagen central */}
            <img src={images[index]} className="main-img" />

            {/* imagen derecha */}
            <img src={getNext()} className="side-img right" onClick={next} />

            {/* 🔥 Flecha derecha */}
            <button className="arrow right-arrow" onClick={next}>
              ❯
            </button>

          </div>

      </div>
    </section>
  );
}

export default Gallery;