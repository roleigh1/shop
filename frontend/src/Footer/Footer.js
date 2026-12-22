import {
  MDBFooter,
  MDBContainer,
  MDBRow,
  MDBCol,
  MDBIcon,
} from "mdb-react-ui-kit";
import { Link } from "react-router-dom";

const Footer = () => {


  return (
    <MDBFooter
      style={{ fontSize: "12px" }}
      bgColor="light"
      className="text-lg-start text-muted text-center"
    >
      <section className="d-flex justify-content-center justify-content-lg-between border-bottom p-4">
        <div className="d-none d-lg-block me-5">
          <span>Folge uns auch auf unseren sozialen Netzwerken:</span>
        </div>

        <div>
          <a href="https://www.facebook.com" className="text-reset me-4">
            <MDBIcon color="secondary" fab icon="facebook-f" />
          </a>

          <a href="https://www.twitter.com" className="text-reset me-4">
            <MDBIcon color="secondary" fab icon="twitter" />
          </a>

          <a href="https://www.google.com" className="text-reset me-4">
            <MDBIcon color="secondary" fab icon="google" />
          </a>

          <a href="https://www.instagram.com" className="text-reset me-4">
            <MDBIcon color="secondary" fab icon="instagram" />
          </a>
        </div>
      </section>

      <section>
        <MDBContainer className="text-md-start mt-5 text-center">
          <MDBRow className="mt-3">


            <MDBCol md="3" lg="4" xl="3" className="mx-auto mb-4">
              <h6 className="fw-bold mb-4">
                <MDBIcon
                  color="secondary"
                  icon="leaf"
                  className="me-3"
                />
                Gärtnerei Leitner
              </h6>

              <p>
                Mitten in Simmering, einem lebendigen Bezirk Wiens, befindet
                sich unsere Gärtnerei. Hier wachsen knackige Salate, aromatische
                Kräuter und frisches Gemüse – mit viel Sorgfalt angebaut und
                für dich ausgewählt.
              </p>
            </MDBCol>


            <MDBCol
              md="3"
              lg="2"
              xl="2"
              className="mx-auto mb-4 flex flex-col"
            >
              <h6 className="fw-bold mb-4">Wichtige Links</h6>

              <Link to="/impressum">   <span aria-hidden="true">Impressum</span></Link>
              <Link to="/datenschutz"> <span aria-hidden="true">Datenschutzerklärung</span></Link>
              <Link to="/allgemeine">  <span>Allgemeine Geschäftsbedingungen</span></Link>
              <Link to="/wiederruf">     <span>Widerrufsbelehrung</span></Link>
            </MDBCol>

            {/* KONTAKT */}
            <MDBCol
              md="4"
              lg="3"
              xl="3"
              className="mb-md-0 mx-auto mb-4"
            >
              <h6 className="fw-bold mb-4">Kontakt</h6>

              <p>
                <MDBIcon
                  color="secondary"
                  icon="home"
                  className="me-2"
                />
                Wien 1110, Österreich
              </p>

              <p>
                <MDBIcon
                  color="secondary"
                  icon="envelope"
                  className="me-3"
                />
                info@gaertnerei-leitner.at
              </p>

              <p>
                <MDBIcon
                  color="secondary"
                  icon="phone"
                  className="me-3"
                />
                +43 1 234 567 88
              </p>
            </MDBCol>

          </MDBRow>
        </MDBContainer>
      </section>

      <div
        className="p-4 text-center"
        style={{ backgroundColor: "rgba(0, 0, 0, 0.05)" }}
      >
        Entwickelt von @RoLeigh
      </div>
    </MDBFooter>
  );
};

export default Footer;

