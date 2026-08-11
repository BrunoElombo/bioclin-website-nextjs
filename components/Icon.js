import {
  Activity,
  Atom,
  Award,
  Bug,
  Building2,
  CheckCircle2,
  Clock,
  Droplet,
  Droplets,
  Dna,
  FlaskConical,
  HeartPulse,
  Lock,
  Microscope,
  ShieldCheck,
  Stethoscope,
  UserRound,
} from "lucide-react";

const registry = {
  activity: Activity,
  atom: Atom,
  award: Award,
  bug: Bug,
  building: Building2,
  check: CheckCircle2,
  clock: Clock,
  dna: Dna,
  droplet: Droplet,
  droplets: Droplets,
  flask: FlaskConical,
  heartPulse: HeartPulse,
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
