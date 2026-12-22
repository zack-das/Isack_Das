
import React from 'react';
import './Cert.css';

import certificateImage from "../../assets/Responnsivewebdesigncertificate.png";
import NetworkCert from "../../assets/NetworkEngineering.png";
import SoftwareEngCer from "../../assets/somakodiSE.jpg";

function Cert() {
  const Certs = [
    {
      image: certificateImage,
      title: "Responsive Web Design",
      link: "https://www.freecodecamp.org/certification/techiedas/responsive-web-design-v9"
    },
    {
      image: NetworkCert,
      title: "Network Engineering",
      link: "https://simpli-web.app.link/e/SZgvZyS2x2b"
    },
    {
      image: SoftwareEngCer,
      title: "Software Engineering",
      link: "#"
    }
  ];

  return (
    <>
      <div className="headingBox">
        <h1 className="certHead">My Certifications</h1>
      </div>

      <div className="cardsOverlay"></div>

      <div className="certs-container">
        {Certs.map((cert, index) => (
          <div className="cert" key={index}>
            <a
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={cert.image} alt={cert.title} />
            </a>
          </div>
        ))}
      </div>
    </>
  );
}

export default Cert;
