const GARDEN_KEY = 'sprouts_and_lands_garden_v1';
const COLLECTIBLES_KEY = 'sprouts_and_lands_collectibles_v1';
const PREFS_KEY = 'sprouts_and_lands_prefs_v1';

const DEFAULT_GARDEN = {
  stage: 0,
  waterCount: 0,
  updatedAt: null,
};

const VALID_COMPANIONS = new Set(['lily', 'bob', 'bat', 'honey', 'twinkle']);
const VALID_POSES = new Set(['front', 'side', 'walk']);

function readJsonSafe(key) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function writeJsonSafe(key, value) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or restricted-context failures gracefully
  }
}

/* ==================== LITTLE GARDEN ==================== */
export function getGardenProgress() {
  const parsed = readJsonSafe(GARDEN_KEY);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { ...DEFAULT_GARDEN };
  }
  const stage =
    typeof parsed.stage === 'number' &&
    Number.isInteger(parsed.stage) &&
    parsed.stage >= 0 &&
    parsed.stage <= 4
      ? parsed.stage
      : 0;
  const waterCount =
    typeof parsed.waterCount === 'number' &&
    Number.isInteger(parsed.waterCount) &&
    parsed.waterCount >= 0 &&
    parsed.waterCount <= 10
      ? parsed.waterCount
      : 0;

  return {
    stage,
    waterCount,
    updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : null,
  };
}

export function saveGardenProgress(nextState) {
  const safeState = {
    stage: Math.max(0, Math.min(4, Number(nextState.stage) || 0)),
    waterCount: Math.max(0, Number(nextState.waterCount) || 0),
    updatedAt: new Date().toISOString(),
  };
  writeJsonSafe(GARDEN_KEY, safeState);
  return safeState;
}

export function resetGardenProgress() {
  const clean = { ...DEFAULT_GARDEN, updatedAt: new Date().toISOString() };
  writeJsonSafe(GARDEN_KEY, clean);
  return clean;
}

/* ==================== COLLECTIBLES ==================== */
export function getDiscoveredCollectibles(validIds = null) {
  const parsed = readJsonSafe(COLLECTIBLES_KEY);
  if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.discoveredIds)) {
    return [];
  }
  const seen = new Set();
  const validSet = Array.isArray(validIds) ? new Set(validIds) : null;

  for (const id of parsed.discoveredIds) {
    if (typeof id === 'string' && (!validSet || validSet.has(id))) {
      seen.add(id);
    }
  }
  return Array.from(seen);
}

export function discoverCollectible(id, validIds = null) {
  if (typeof id !== 'string') return { ids: getDiscoveredCollectibles(validIds), isNew: false };
  if (Array.isArray(validIds) && !validIds.includes(id)) {
    return { ids: getDiscoveredCollectibles(validIds), isNew: false };
  }

  const current = getDiscoveredCollectibles(validIds);
  if (current.includes(id)) {
    return { ids: current, isNew: false };
  }
  const updated = [...current, id];
  writeJsonSafe(COLLECTIBLES_KEY, {
    discoveredIds: updated,
    updatedAt: new Date().toISOString(),
  });
  return { ids: updated, isNew: true };
}

export function resetDiscoveredCollectibles() {
  writeJsonSafe(COLLECTIBLES_KEY, {
    discoveredIds: [],
    updatedAt: new Date().toISOString(),
  });
  return [];
}

/* ==================== WORLD DISCOVERY & COMPANION PREFS ==================== */
export function getWorldPreferences(validWorldIds = []) {
  const parsed = readJsonSafe(PREFS_KEY);
  const validWorldSet = new Set(validWorldIds);
  const defaultVisited = validWorldIds.length > 0 ? [validWorldIds[0]] : [];

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return {
      visitedWorldIds: defaultVisited,
      selectedCompanionId: 'lily',
      preferredPose: 'front',
    };
  }

  const visited = Array.isArray(parsed.visitedWorldIds)
    ? Array.from(
        new Set(
          parsed.visitedWorldIds.filter(
            (id) => typeof id === 'string' && (validWorldSet.size === 0 || validWorldSet.has(id))
          )
        )
      )
    : defaultVisited;

  if (visited.length === 0 && defaultVisited.length > 0) {
    visited.push(defaultVisited[0]);
  }

  const selectedCompanionId = VALID_COMPANIONS.has(parsed.selectedCompanionId)
    ? parsed.selectedCompanionId
    : 'lily';

  const preferredPose = VALID_POSES.has(parsed.preferredPose)
    ? parsed.preferredPose
    : 'front';

  return {
    visitedWorldIds: visited,
    selectedCompanionId,
    preferredPose,
  };
}

export function saveWorldPreferences(patch, validWorldIds = []) {
  const current = getWorldPreferences(validWorldIds);
  const merged = {
    visitedWorldIds: Array.isArray(patch.visitedWorldIds)
      ? Array.from(new Set(patch.visitedWorldIds))
      : current.visitedWorldIds,
    selectedCompanionId: VALID_COMPANIONS.has(patch.selectedCompanionId)
      ? patch.selectedCompanionId
      : current.selectedCompanionId,
    preferredPose: VALID_POSES.has(patch.preferredPose)
      ? patch.preferredPose
      : current.preferredPose,
  };
  writeJsonSafe(PREFS_KEY, merged);
  return merged;
}
