import type { TeamMember } from '@/types/team-member';

const API_URL = 'https://people.nifeup.com';
const REQUEST_TIMEOUT_MS = 5000;

const MEMBER_GROUPS = [
  'board',
  'general-assembly',
  'fiscal-council',
  'active-members',
  'recruits'
] as const;

export type MemberGroup = (typeof MEMBER_GROUPS)[number];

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

/**
 * Fetches every group. A group that fails is logged and returned empty, so it doesn't break the rest.
 * Board members are also in `active-members`.
 */
export async function fetchAllMembers(
  fetch: typeof globalThis.fetch = globalThis.fetch
): Promise<Record<MemberGroup, TeamMember[]>> {
  const entries = await Promise.all(
    MEMBER_GROUPS.map(async (group) => {
      const members = await fetchMembers(group, fetch).catch((error) => {
        console.warn(`[People] Failed to fetch ${group}:`, error);
        return [];
      });
      return [group, members] as const;
    })
  );
  return Object.fromEntries(entries) as Record<MemberGroup, TeamMember[]>;
}
