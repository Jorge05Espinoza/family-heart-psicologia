import AgendarButton from "./AgendarButton";

function CtaBand() {
  return (
    <section className="cta-band">
      <div className="container text-center">
        <h2>Tal vez este sea un buen momento para empezar</h2>
        <p>
          Si estás atravesando ansiedad, estrés o una crisis personal, no necesitas
          tener todo claro para pedir ayuda. Este espacio es un punto de partida.
        </p>
        <AgendarButton
          className="cta-band-btn"
          text="Agendar una cita"
        />
      </div>
    </section>
  );
}

export default CtaBand;