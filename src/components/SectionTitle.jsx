
import { motion } from "framer-motion";

function SectionTitle({ subtitle, title, description }) {
  return (
    <motion.div
      className="section-title"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <span className="section-subtitle">
        {subtitle}
      </span>

      <h2 className="gradient-text">
        {title}
      </h2>

      {description && (
        <p>{description}</p>
      )}

      <div className="section-title-line"></div>
    </motion.div>
  );
}

export default SectionTitle;
