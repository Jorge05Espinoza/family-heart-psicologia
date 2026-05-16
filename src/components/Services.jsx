function Services() {
  return (
    <section style={{marginBottom: "247px"}} className="py-5 text-center" id="servicios">
      <div className="container">
        <h2 style={{marginTop: "200px"}} className="mb-5">Servicios</h2>

        <div className="row">
          
          {[
              "Ansiedad",
              "Depresión",
              "Ideación suicida",
              "Adicciones",
              "Terapia para adolescentes",
              "Terapia para adultos"
            ].map((s, i) => (
            <div className="col-md-4 mb-4" key={i}>
              <div className="card h-100 border-0 shadow-sm" style={{ borderRadius: "15px" }}>
                <div className="card-body">
                  <h5 style={{ color: "#000000" }}>{s}</h5>
                  <p>
                    Atención profesional con enfoque humano y personalizado.
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;