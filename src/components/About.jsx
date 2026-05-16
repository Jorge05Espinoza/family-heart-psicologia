import psicologoImg from '../img/psicologo.png';

function About() {
  return (
    <section className="py-5" id="sobre-mi">
      <div className="container">
        <div className="row align-items-center">
          
          <div style={{marginTop: "200px", marginBottom: "50px"}} className="col-md-6">
            <img 
              src={psicologoImg}
              className="img-fluid rounded shadow"
              alt="psicóloga"
            />
          </div>

          <div className="col-md-6">  
            <h2 style={{ color: "#7E6A8C",  }}>Sobre mí</h2>
            <p>
              Soy psicóloga especializada en atención a adolescentes y adultos, enfocada en 
              el tratamiento de ansiedad, depresión e ideación suicida.
            </p>

            <p>
              Mi objetivo es brindarte un espacio seguro donde puedas trabajar en tu bienestar emocional.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
export default About;