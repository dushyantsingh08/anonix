import Cookies from 'js-cookie';

export const ANIMAL_NAMES = [
  "Neon Tiger", "Cyber Punk", "Glitch Wolf", "Digital Ghost", 
  "Quantum Bear", "Pixel Fox", "Vapor Wave", "Synth Cat",
  "Cosmic Owl", "Retro Rabbit", "Logic Lizard", "Code Cobra",
  "Binary Bat", "Plasma Panda", "Vector Viper", "Null Narwhal"
];

export const colors = [
    "emerald", "amber", "blue", "orange", "violet", "indigo", "green", "rose",
    "teal", "cyan", "lime", "fuchsia", "yellow", "purple", "pink", "stone",
]

export interface UserIdentity {
  id: string;
  name: string;
  avatar: string;
  color: string;
}

export function generateAnonymousUser(): UserIdentity {
  // 1. Check Cookies first
  const stored = Cookies.get('anonconf_identity');
  
  if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error("Failed to parse identity", e);
      }
  }

  const id = crypto.randomUUID();
  const name = ANIMAL_NAMES[Math.floor(Math.random() * ANIMAL_NAMES.length)];
  const avatar = `https://api.dicebear.com/9.x/avataaars/svg?seed=${id}`;

  const identity = { id, name, avatar, color: colors[Math.floor(Math.random() * colors.length)] };

  Cookies.set('anonconf_identity', JSON.stringify(identity), { expires: 1, path: '/' });
 
  return identity;
}

export function getStoredIdentity(): UserIdentity | null {
  const stored = Cookies.get('anonconf_identity');
  return stored ? JSON.parse(stored) : null;
}