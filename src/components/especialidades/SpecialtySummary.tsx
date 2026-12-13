import React from "react";
import { Apple, BookOpen, Brain, Dumbbell, HeartPulse, Leaf, MessageCircle, Puzzle, Smile, Stethoscope } from "lucide-react";
import {
  SPECIALTIES,
  summarizeSpecialtyLines,
  type SpecialtyData,
  type SpecialtyKey,
} from "../../lib/especialidades";
import "../../styles/especialidades.css";

const ICONS: Record<SpecialtyKey, React.ComponentType<{ size?: number }>> = {
  geral: Stethoscope,
  cardiologia: HeartPulse,
  odontologia: Smile,
  fisioterapia: Dumbbell,
  psicologia: Brain,
  neuropsicologia: Puzzle,
  psicopedagogia: BookOpen,
  fonoaudiologia: MessageCircle,
  nutricao: Apple,
  integrativas: Leaf,
};

export const SpecialtySummary: React.FC<{
  specialtyKey?: SpecialtyKey;
  specialtyData?: SpecialtyData;
}> = ({ specialtyKey = "geral", specialtyData }) => {
  const lines = summarizeSpecialtyLines(specialtyKey, specialtyData);
  if (lines.length === 0) return null;
  const meta = SPECIALTIES[specialtyKey] || SPECIALTIES.geral;
  const Icon = ICONS[specialtyKey] || Stethoscope;

  return (
    <div className="esp-summary">
      <span className="esp-summary-badge">
        <Icon size={12} /> {meta.label}
      </span>
      <ul className="esp-summary-list">
        {lines.map((line, i) => (
          <li key={i}>{line}</li>
        ))}
      </ul>
    </div>
  );
};
