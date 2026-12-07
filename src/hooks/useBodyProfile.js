import { useCallback, useState } from 'react';

const STORAGE_KEY = 'rewear.bodyProfile';

export const DEFAULT_PROFILE = {
  height: 172, // cm
  weight: 64, // kg
  chest: 92, // cm
  waist: 76, // cm
  hips: 96, // cm
  shoulder: 44, // cm
  skin: 1, // index di SKIN_TONES
  hair: 'waves',
};

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...DEFAULT_PROFILE, ...JSON.parse(raw) } : DEFAULT_PROFILE;
  } catch {
    return DEFAULT_PROFILE;
  }
}

// Profil tubuh disimpan di browser pengguna (localStorage), tidak dikirim ke server.
export default function useBodyProfile() {
  const [profile, setProfile] = useState(load);

  const saveProfile = useCallback((next) => {
    setProfile(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* penyimpanan diblokir: profil tetap jalan selama sesi */
    }
  }, []);

  return [profile, saveProfile];
}
