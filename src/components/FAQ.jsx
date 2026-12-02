import EasterEgg from "./EasterEgg";

function FAQ() {
  return (
    <div>
      <div className="container my-5">
        <div className="row justify-content-center">
          <div className="col-lg-9">
            <h2 className="text-center titulo mb-3 mt-3 resalto linea">
              PREGUNTAS FRECUENTES
            </h2>
            <p className="text-center text-secondary mb-4 fs-5">
              Encuentra respuestas a las preguntas más comunes sobre nuestros productos y servicios.
            </p>

            <div className="accordion" id="faq">
              <div className="accordion-item mb-2">
                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed medio"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#faq1"
                  >

                    ¿Qué productos ofrecen?
                  </button>
                </h2>

                <div
                  id="faq1"
                  className="accordion-collapse collapse "
                  data-bs-parent="#faq"
                >
                  <div className="accordion-body">
                    Ofrecemos nuestro producto estrella: Cruz Blanca, un talco multiusos cuya fórmula ha sido perfeccionada a lo largo de más de 40 años de experiencia, manteniendo su calidad y confianza generación tras generación.
                    Disponible en dos presentaciones: 100 g y 40 g.
                  </div>
                </div>
              </div>



              <div className="accordion-item mb-2">
                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed medio"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#faq3"
                  >
                    ¿Dónde puedo encontrar Cruz Blanca?
                  </button>
                </h2>

                <div
                  id="faq3"
                  className="accordion-collapse collapse"
                  data-bs-parent="#faq"
                >
                  <div className="accordion-body">
                    Puedes encontrar tu punto de venta más cercano dando clic aquí:

                    <a href="/mapa" className="btn btncb ms-2">
                      <i className="bi bi-geo-alt-fill me-2"></i>
                      CLICK AQUÍ
                    </a>
                  </div>
                </div>
              </div>

              <div className="accordion-item mb-2">
                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed medio"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#faq4"
                  >
                    ¿Cuáles son sus precios?
                  </button>
                </h2>

                <div
                  id="faq4"
                  className="accordion-collapse collapse"
                  data-bs-parent="#faq"
                >
                  <div className="accordion-body text-center">
                    <img
                      src="/Precios.png"
                      alt="Precios de los productos Cruz Blanca"
                      className="img-fluid rounded-3"
                      style={{
                        
                        width: "100%",
                        height: "auto"
                      }}
                    />

                  </div>
                </div>
              </div>

              <div className="accordion-item mb-2">
                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed medio"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#faq5"
                  >
                    ¿Cómo puedo comunicarme con ustedes?
                  </button>
                </h2>

                <div
                  id="faq5"
                  className="accordion-collapse collapse"
                  data-bs-parent="#faq"
                >
                  <div className="accordion-body">
                    Puedes comunicarte con nosotros mediante teléfono llamando al <a className="LinkF" href="tel:+51959196872">+51 959 196 872</a>; o por correo
                    electrónico <a className="LinkF" href="mailto:cruzblancaaleluyahpe.com">cruzblancaaleluyahpe.com</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <EasterEgg />
    </div>
  );
}

export default FAQ;
