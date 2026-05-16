import './styles/Agendar.css';

function Agendar() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = {
      nombre: e.target.nombre.value,
      email: e.target.email.value,
      telefono: e.target.telefono.value,
      fecha: e.target.fecha.value,
      hora: e.target.hora.value,
      motivo: e.target.motivo.value,
      notas: e.target.notas.value
    };

    if (!formData.nombre || !formData.email || !formData.fecha || !formData.hora) {
      alert('Por favor completa todos los campos requeridos');
      return;
    }

    const citaDateTime = new Date(`${formData.fecha}T${formData.hora}`);
    if (citaDateTime <= new Date()) {
      alert('La fecha y hora deben ser futuras');
      return;
    }

    console.log('Cita agendada:', formData);
    alert(`¡Cita agendada para el ${formData.fecha} a las ${formData.hora}!`);
    e.target.reset();
  };

  const fechaMinima = new Date().toISOString().split('T')[0];

  return (
    <section className="agendar-section" id="agendar">
      <div style={{ marginTop: "45px"}} className="container">
        <div className="agendar-card">
          <h2>Agendar una cita</h2>
          <p className="subtitle">
            Completa tus datos y selecciona la fecha y hora que mejor se adapte a ti.
          </p>

          <form onSubmit={handleSubmit} className="agendar-form">

            <div className="form-group">
              <label htmlFor="nombre">Nombre completo *</label>
              <input type="text" id="nombre" name="nombre"
                placeholder="Tu nombre completo" required />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Correo electrónico *</label>
                <input type="email" id="email" name="email"
                  placeholder="tucorreo@email.com" required />
              </div>
              <div className="form-group">
                <label htmlFor="telefono">Teléfono</label>
                <input type="tel" id="telefono" name="telefono"
                  placeholder="+6622 123 456" />
              </div>
            </div>

            {/* Bloque de fecha y hora */}
            <div className="date-block">
              <p className="date-block-title">Fecha y hora</p>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="fecha">Fecha *</label>
                  <input type="date" id="fecha" name="fecha"
                    min={fechaMinima} required />
                </div>
                <div className="form-group">
                  <label htmlFor="hora">Hora *</label>
                  <select id="hora" name="hora" required>
                    <option value="">Selecciona una hora</option>
                    <option value="09:00">09:00</option>
                    <option value="10:00">10:00</option>
                    <option value="11:00">11:00</option>
                    <option value="12:00">12:00</option>
                    <option value="13:00">13:00</option>
                    <option value="14:00">14:00</option>
                    <option value="15:00">15:00</option>
                    <option value="16:00">16:00</option>
                    <option value="17:00">17:00</option>
                    <option value="18:00">18:00</option>
                    <option value="19:00">19:00</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="motivo">Motivo de la consulta</label>
              <select id="motivo" name="motivo">
                <option value="">Selecciona un motivo</option>
                <option value="consulta-general">Consulta general</option>
                <option value="terapia-individual">Terapia individual</option>
                <option value="evaluacion">Evaluación</option>
                <option value="otro">Otro</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="notas">Notas adicionales</label>
              <textarea id="notas" name="notas"
                placeholder="Cuéntame sobre tu situación o lo que necesites..."
                rows="4" />
            </div>

            <button type="submit" className="btn-agendar">
              Agendar cita
            </button>

          </form>
        </div>
      </div>
    </section>
  );
}

export default Agendar;