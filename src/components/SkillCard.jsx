
import { motion } from "framer-motion";

import {
  Code2,
  Monitor,
  Server,
  Database,
  BrainCircuit,
  BarChart3,
  Wrench,
  Laptop
} from "lucide-react";

const iconMap = {
  code: Code2,
  frontend: Monitor,
  backend: Server,
  database: Database,
  ai: BrainCircuit,
  analytics: BarChart3,
  tools: Wrench,
  computer: Laptop
};

function SkillCard({ category, index }) {

  const Icon = iconMap[category.icon] || Code2;

  return (
    <motion.article
      className="skill-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: (index % 4) * 0.1
      }}
      whileHover={{ y: -7 }}
    >

      <div className="skill-card-header">

        <div className="skill-category-icon">
          <Icon size={27} />
        </div>

        <h3>{category.title}</h3>

      </div>

      <div className="skill-tags">

        {category.skills.map((skill) => (
          <span
            key={skill}
            className="skill-tag"
          >
            {skill}
          </span>
        ))}

      </div>

    </motion.article>
  );
}

export default SkillCard;
