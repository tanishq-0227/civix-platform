const STORAGE_KEY = 'civix_petitions_v1';

const INITIAL_PETITIONS = [
  {
    id: 'pet-101',
    title: 'Repair Damaged Main Road & Install Streetlights on NH-34 Service Lane',
    description:
      'Severe potholes and zero functional streetlights along the 3 km service stretch cause daily traffic bottlenecks and night-time accidents for commuters and students.',
    category: 'Infrastructure',
    location: 'Muradnagar, Ghaziabad, UP',
    evidenceUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=900&q=80',
    status: 'IN_PROGRESS',
    goal: 500,
    supportersCount: 384,
    signedBy: ['user-2', 'user-3'],
    createdBy: { id: 'user-2', name: 'Rohan Sharma' },
    createdAt: '2026-11-12',
    updates: [
      { date: '2026-11-14', status: 'UNDER_REVIEW', note: 'Verified by Municipal Ward Inspector.' },
      { date: '2026-11-19', status: 'IN_PROGRESS', note: 'Tender approved; LED pole installation started.' },
    ],
    comments: [
      { id: 'c1', author: 'Ananya Verma', text: 'Desperately needed near the college crossing!', date: '2026-11-13' },
      { id: 'c2', author: 'Vikram Singh', text: 'Signed and shared in our RWA group.', date: '2026-11-15' },
    ],
  },
  {
    id: 'pet-102',
    title: 'Daily Garbage Collection & Covered Waste Bins in Sector 4 Market',
    description:
      'Open garbage dumping behind the main market attracts stray animals and creates severe hygiene hazards. We request daily morning pickup and 6 covered bins.',
    category: 'Sanitation',
    location: 'Sadar Bazar, Agra, UP',
    evidenceUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=900&q=80',
    status: 'UNDER_REVIEW',
    goal: 300,
    supportersCount: 245,
    signedBy: [],
    createdBy: { id: 'user-3', name: 'Priya Nair' },
    createdAt: '2026-11-16',
    updates: [
      { date: '2026-11-18', status: 'UNDER_REVIEW', note: 'Forwarded to Sanitation Department Zone-2.' },
    ],
    comments: [
      { id: 'c3', author: 'Kabir Das', text: 'Shopkeepers are ready to cooperate with segregation.', date: '2026-11-17' },
    ],
  },
  {
    id: 'pet-103',
    title: 'Restore Regular Clean Drinking Water Supply in Ward 12',
    description:
      'Low water pressure and muddy supply during morning hours over the past two weeks. Urgent pipeline inspection and booster pump repair requested.',
    category: 'Water Supply',
    location: 'Mathura, UP',
    evidenceUrl: '',
    status: 'RESOLVED',
    goal: 400,
    supportersCount: 412,
    signedBy: [],
    createdBy: { id: 'user-4', name: 'Amitabh Joshi' },
    createdAt: '2026-11-02',
    updates: [
      { date: '2026-11-05', status: 'IN_PROGRESS', note: 'Pipeline leakage identified near main valve.' },
      { date: '2026-11-10', status: 'RESOLVED', note: 'Valve replaced and water quality tested clear.' },
    ],
    comments: [],
  },
  {
    id: 'pet-104',
    title: 'Dedicated Electric Feeder Bus Route from Railway Station to University Campus',
    description:
      'Over 4,000 daily students face unsafe auto-rickshaw overcrowding. A scheduled morning and evening e-bus shuttle will improve safety and cut emissions.',
    category: 'Public Transport',
    location: 'Chaumuhan, Mathura, UP',
    evidenceUrl: '',
    status: 'PENDING',
    goal: 1000,
    supportersCount: 690,
    signedBy: [],
    createdBy: { id: 'user-1', name: 'Tanishq' },
    createdAt: '2026-11-20',
    updates: [],
    comments: [
      { id: 'c4', author: 'Sneha Gupta', text: 'Full support! Morning commute is a nightmare.', date: '2026-11-21' },
    ],
  },
];

export function getPetitions() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PETITIONS));
    return INITIAL_PETITIONS;
  }
  return JSON.parse(raw);
}

export function savePetitions(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export function getPetitionById(id) {
  return getPetitions().find((p) => p.id === id);
}

export function addPetition(data, user) {
  const list = getPetitions();
  const newPetition = {
    id: `pet-${Date.now()}`,
    title: data.title,
    description: data.description,
    category: data.category,
    location: data.location,
    evidenceUrl: data.evidenceUrl || '',
    status: 'PENDING',
    goal: Number(data.goal) || 500,
    supportersCount: 1,
    signedBy: [user.id],
    createdBy: { id: user.id, name: user.name },
    createdAt: new Date().toISOString().split('T')[0],
    updates: [],
    comments: [],
  };
  const updated = [newPetition, ...list];
  savePetitions(updated);
  return newPetition;
}

export function toggleSupportPetition(petitionId, userId) {
  const list = getPetitions();
  const updated = list.map((p) => {
    if (p.id !== petitionId) return p;
    const alreadySigned = p.signedBy?.includes(userId);
    const signedBy = alreadySigned
      ? p.signedBy.filter((id) => id !== userId)
      : [...(p.signedBy || []), userId];
    return {
      ...p,
      signedBy,
      supportersCount: alreadySigned ? Math.max(0, p.supportersCount - 1) : p.supportersCount + 1,
    };
  });
  savePetitions(updated);
  return updated.find((p) => p.id === petitionId);
}

export function addCommentToPetition(petitionId, authorName, text) {
  const list = getPetitions();
  const updated = list.map((p) => {
    if (p.id !== petitionId) return p;
    const newComment = {
      id: `c-${Date.now()}`,
      author: authorName,
      text,
      date: new Date().toISOString().split('T')[0],
    };
    return {
      ...p,
      comments: [...(p.comments || []), newComment],
    };
  });
  savePetitions(updated);
  return updated.find((p) => p.id === petitionId);
}

export function updatePetitionStatusAdmin(petitionId, status, note) {
  const list = getPetitions();
  const updated = list.map((p) => {
    if (p.id !== petitionId) return p;
    const updateEntry = {
      date: new Date().toISOString().split('T')[0],
      status,
      note: note || `Status updated to ${status}`,
    };
    return {
      ...p,
      status,
      updates: [...(p.updates || []), updateEntry],
    };
  });
  savePetitions(updated);
  return updated;
}

export function deletePetitionAdmin(petitionId) {
  const updated = getPetitions().filter((p) => p.id !== petitionId);
  savePetitions(updated);
  return updated;
}