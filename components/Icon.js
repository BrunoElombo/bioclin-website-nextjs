import {
  Activity,
  Award,
  Building2,
  CheckCircle2,
  Clock,
  Droplet,
  Dna,
  FlaskConical,
  Lock,
  Microscope,
  ShieldCheck,
  Stethoscope,
  UserRound,
} from "lucide-react";

const registry = {
  activity: Activity,
  award: Award,
  building: Building2,
  check: CheckCircle2,
  clock: Clock,
  dna: Dna,
  droplet: Droplet,
  flask: FlaskConical,
  lock: Lock,
  microscope: Microscope,
  shield: ShieldCheck,
  stethoscope: Stethoscope,
  user: UserRound,
};

/**
 * Single icon family (Lucide), single stroke width — keeps the icon language
 * consistent across every section. Decorative by default.
 */
export default function Icon({ name, className = "h-6 w-6", label }) {
  const Glyph = registry[name] ?? Activity;

  return (
    <Glyph
      className={className}
      strokeWidth={1.75}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
    />
  );
}
