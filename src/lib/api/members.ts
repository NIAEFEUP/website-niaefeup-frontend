import latestData from '$lib/data/api/generations/latest.json';
import type { TeamMember } from '@/types/team-member';

const API_URL = 'https://people.nifeup.com';
const REQUEST_TIMEOUT_MS = 5000;

// Each API group and the section of latest.json used when the API fails.
const FALLBACK_SECTIONS = {
  board: 'Direção',
  'general-assembly': 'Mesa da Assembleia Geral',
  'fiscal-council': 'Conselho Fiscal',
  'active-members': 'Membros',
  recruits: 'Recrutas'
} as const;

export type MemberGroup = keyof typeof FALLBACK_SECTIONS;

type ApiMember = {
  firstName: string;
  lastName: string;
  photoUrl: string | null;
};

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

const isApiMember = (value: unknown): value is ApiMember =>
  isObject(value) &&
  typeof value.firstName === 'string' &&
  typeof value.lastName === 'string' &&
  (value.photoUrl === null || typeof value.photoUrl === 'string');

/** Fetches one group from the people API. Throws on any failure. */
export async function fetchMembers(
  group: MemberGroup,
  fetch: typeof globalThis.fetch = globalThis.fetch
): Promise<TeamMember[]> {
  const res = await fetch(`${API_URL}/${group}`, {
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
  });
  if (!res.ok) throw new Error(`People API responded with ${res.status}`);

  const body: unknown = await res.json();
  if (!isObject(body) || !Array.isArray(body.members) || !body.members.every(isApiMember)) {
    throw new Error('Unexpected response shape from the people API');
  }

  return body.members.map((member, index) => ({
    // The API has no ids and names can repeat, so this is only unique within one response.
    id: `${group}-${index}`,
    name: `${member.firstName} ${member.lastName}`.trim(),
    photo: member.photoUrl ?? undefined
  }));
}

function getFallbackMembers(group: MemberGroup): TeamMember[] {
  const sections: { section: string; accounts: TeamMember[] }[] = latestData;
  return sections.find(({ section }) => section === FALLBACK_SECTIONS[group])?.accounts ?? [];
}

/** Returns one group, falling back to latest.json if the API fails or is empty. Never throws. */
export async function getMembers(
  group: MemberGroup,
  fetch: typeof globalThis.fetch = globalThis.fetch
): Promise<TeamMember[]> {
  try {
    const members = await fetchMembers(group, fetch);
    if (members.length > 0) return members;
    console.warn(`[People] No members returned for ${group}, using local members`);
  } catch (error) {
    console.warn(`[People] Failed to fetch ${group}, using local members:`, error);
  }
  return getFallbackMembers(group);
}

/**
 * Returns every group, each with its own fallback.
 * Board members are also in `active-members` when it comes from the API.
 */
export async function getAllMembers(
  fetch: typeof globalThis.fetch = globalThis.fetch
): Promise<Record<MemberGroup, TeamMember[]>> {
  const groups = Object.keys(FALLBACK_SECTIONS) as MemberGroup[];
  const entries = await Promise.all(
    groups.map(async (group) => [group, await getMembers(group, fetch)] as const)
  );
  return Object.fromEntries(entries) as Record<MemberGroup, TeamMember[]>;
}
