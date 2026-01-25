export const ANIMAL_NAMES = [
  "Neon Tiger", "Cyber Punk", "Glitch Wolf", "Digital Ghost", 
  "Quantum Bear", "Pixel Fox", "Vapor Wave", "Synth Cat",
  "Cosmic Owl", "Retro Rabbit", "Logic Lizard", "Code Cobra",
  "Binary Bat", "Plasma Panda", "Vector Viper", "Null Narwhal"
];

export interface UserIdentity {
  id: string;
  name: string;
  avatar: string;
}

export function generateAnonymousUser(): UserIdentity {
  // Check if we already have one in storage
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('anonconf_identity');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error("Failed to parse identity", e);
      }
    }
  }

  // Generate new one
  const id = crypto.randomUUID();
  const name = ANIMAL_NAMES[Math.floor(Math.random() * ANIMAL_NAMES.length)];
  const avatar = `https://api.dicebear.com/9.x/avataaars/svg?seed=${id}`;

  const identity = { id, name, avatar };

  // Save to storage
  if (typeof window !== 'undefined') {
    localStorage.setItem('anonconf_identity', JSON.stringify(identity));
  }

  return identity;
}

export function getStoredIdentity(): UserIdentity | null {
  if (typeof window === 'undefined') return null;
  const stored = localStorage.getItem('anonconf_identity');
  return stored ? JSON.parse(stored) : null;
}
