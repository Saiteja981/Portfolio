
import { useState, useRef } from "react";
import { motion } from "framer-motion";

import {
  Award,
  ExternalLink,
  CalendarDays,
  FileText,
  X
} from "lucide-react";

function CertificateCard({ certificate, index }) {

  const [imageError, setImageError] = useState(false);

  const dialogRef = useRef(null);

  const openCertificate = () => {
    dialogRef.current?.showModal();
  };

  const closeCertificate = () => {
    dialogRef.current?.close();
  };

  return (
    <>

      <motion.article
        className="certificate-card"
        style={{
          "--certificate-color": certificate.color
        }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.5,
          delay: (index % 3) * 0.1
        }}
        whileHover={{ y: -6 }}
      >

        <div className="certificate-image">

          {certificate.image && !imageError ? (

            <img
              src={certificate.image}
              alt={`${certificate.name} certificate`}
              loading="lazy"
              onError={() => setImageError(true)}
            />

          ) : (

            <div className="certificate-fallback">

              <Award size={52} />

              <span>{certificate.shortName}</span>

            </div>

          )}

        </div>

        <div className="certificate-content">

          <span className="certificate-category">
            {certificate.category}
          </span>

          <h3>{certificate.name}</h3>

          <p className="certificate-organization">
            {certificate.organization}
          </p>

          <div className="certificate-year">

            <CalendarDays size={16} />

            {certificate.year}

          </div>

          <div className="certificate-actions">

            {certificate.image && !imageError && (

              <button
                type="button"
                className="certificate-link"
                onClick={openCertificate}
              >

                <FileText size={17} />

                View Certificate

              </button>

            )}

            {certificate.credentialUrl && (

              <a
                href={certificate.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="certificate-link"
              >

                Verify Credential

                <ExternalLink size={16} />

              </a>

            )}

          </div>

        </div>

      </motion.article>

      {/* Certificate Popup */}

      {certificate.image && !imageError && (

        <dialog
          ref={dialogRef}
          className="certificate-modal"
          aria-label={`${certificate.name} certificate`}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeCertificate();
            }
          }}
        >

          <div className="certificate-modal-content">

            <div className="certificate-modal-header">

              <h3>{certificate.name}</h3>

              <button
                type="button"
                className="certificate-modal-close"
                onClick={closeCertificate}
                aria-label="Close certificate"
                autoFocus
              >

                <X size={25} />

              </button>

            </div>

            <img
              src={certificate.image}
              alt={`${certificate.name} certificate`}
            />

            <div className="certificate-modal-footer">

              <p>{certificate.organization}</p>

              {certificate.certificate && (

                <a
                  href={certificate.certificate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="secondary-btn"
                >

                  Open Full Image

                  <ExternalLink size={17} />

                </a>

              )}

            </div>

          </div>

        </dialog>

      )}

    </>
  );
}

export default CertificateCard;
