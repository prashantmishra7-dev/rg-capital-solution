import {
  Banknote, BookOpen, Briefcase, Building2, Calculator, Car, ChartLine, Check, ClipboardList, Clock, Coins, Compass, Eye,
  Factory, FileText, GraduationCap, Handshake, HardHat, HeartPulse, House, Info, Landmark, Lock, Mail, MapPin, Percent, Phone, Scale,
  Search, Send, ShieldCheck, Store, Target, User, Users, Wallet, type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/types/content";

const registry: Record<IconName, LucideIcon> = {
  user: User, home: House, briefcase: Briefcase, building: Building2, graduation: GraduationCap, car: Car, coins: Coins,
  chart: ChartLine, wallet: Wallet, heart: HeartPulse, search: Search, clipboard: ClipboardList, send: Send,
  handshake: Handshake, shield: ShieldCheck, file: FileText, calculator: Calculator, scale: Scale, info: Info,
  compass: Compass, book: BookOpen, users: Users, target: Target, eye: Eye, check: Check, phone: Phone, mail: Mail,
  map: MapPin, clock: Clock, landmark: Landmark, percent: Percent, lock: Lock,
  store: Store, hardhat: HardHat, banknote: Banknote, factory: Factory,
};

/** Decorative icon from the curated set. Hidden from assistive technology; pair it with visible text. */
export function Icon({ name, size = 22, className }: { name: IconName; size?: number; className?: string }) {
  const Component = registry[name];
  return <Component size={size} strokeWidth={1.75} aria-hidden="true" focusable="false" className={className} />;
}
