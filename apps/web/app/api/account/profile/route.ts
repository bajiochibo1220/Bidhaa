import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../../feed/_auth';
import { parseCustomerLocation, type CustomerLocationField } from '../../../customer-location';
import { verifySocialAsset } from '../../feed/media/_cloudinary';

const USERNAME_PATTERN = /^[a-z0-9][a-z0-9_]{1,28}[a-z0-9]$/u;
const locationFields = ['continent', 'region', 'country', 'countryRegion', 'county', 'subCounty', 'ward'] as const satisfies readonly CustomerLocationField[];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export async function GET(request: Request): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor || actor.role === 'admin') return Response.json({ error: 'Sign in to view account settings.' }, { status: 401 });
  if (!process.env.DATABASE_URL) return Response.json({ error: 'Account storage is not configured.' }, { status: 503 });
  try {
    const account = await createDatabaseClient().platformAccount.findUnique({
      where: { id: actor.userId },
      select: {
        username: true, avatarUrl: true, bio: true, email: true, phoneE164: true, showEmail: true, showPhone: true, showLocation: true,
        continent: true, region: true, country: true, countryRegion: true, county: true, subCounty: true, ward: true,
      },
    });
    if (!account) return Response.json({ error: 'Account could not be found.' }, { status: 404 });
    const { showLocation, ...profile } = account;
    return Response.json({
      profile: {
        ...profile,
        location: Object.fromEntries(locationFields.map((field) => [field, account[field] ?? ''])),
        showLocation,
      },
    }, { headers: { 'cache-control': 'no-store' } });
  } catch {
    return Response.json({ error: 'Account settings could not be loaded. Please retry.' }, { status: 500 });
  }
}

export async function PATCH(request: Request): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor || actor.role === 'admin') return Response.json({ error: 'Sign in to update account settings.' }, { status: 401 });
  if (!process.env.DATABASE_URL) return Response.json({ error: 'Account storage is not configured.' }, { status: 503 });

  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return Response.json({ error: 'Enter valid account settings.' }, { status: 400 });
  }
  if (!isRecord(input)) return Response.json({ error: 'Enter valid account settings.' }, { status: 400 });

  const data: {
    username?: string;
    bio?: string;
    showEmail?: boolean;
    showPhone?: boolean;
    showLocation?: boolean;
    avatarUrl?: string | null;
    continent?: string | null;
    region?: string | null;
    country?: string | null;
    countryRegion?: string | null;
    county?: string | null;
    subCounty?: string | null;
    ward?: string | null;
  } = {};
  if (Object.hasOwn(input, 'username')) {
    if (typeof input.username !== 'string') return Response.json({ error: 'Choose a valid username.' }, { status: 400 });
    const username = input.username.trim().toLowerCase();
    if (!USERNAME_PATTERN.test(username)) return Response.json({ error: 'Usernames must be 3–30 characters using letters, numbers, and underscores.' }, { status: 400 });
    data.username = username;
  }
  if (Object.hasOwn(input, 'avatarUrl')) {
    if (input.avatarUrl === null) data.avatarUrl = null;
    else if (typeof input.avatarUrl === 'string' && input.avatarUrl.length <= 2048) {
      try {
        const avatar = new URL(input.avatarUrl);
        const match = avatar.pathname.match(/^\/[^/]+\/image\/upload\/(?:v\d+\/)?(bidhaalink\/social\/bidhaalink_social_[A-Za-z0-9_-]+)\.(?:jpg|jpeg|png|webp|gif)$/u);
        const verified = match?.[1] ? await verifySocialAsset(match[1], 'image', actor.userId) : null;
        if (avatar.protocol !== 'https:' || !verified || verified.secureUrl !== avatar.toString()) return Response.json({ error: 'Choose a verified profile photo upload.' }, { status: 400 });
        data.avatarUrl = verified.secureUrl;
      } catch { return Response.json({ error: 'Choose a valid profile photo.' }, { status: 400 }); }
    } else return Response.json({ error: 'Choose a valid profile photo.' }, { status: 400 });
  }
  if (Object.hasOwn(input, 'bio')) {
    if (typeof input.bio !== 'string' || input.bio.length > 240) return Response.json({ error: 'Your bio must be 240 characters or fewer.' }, { status: 400 });
    data.bio = input.bio.trim();
  }
  if (Object.hasOwn(input, 'showEmail')) {
    if (typeof input.showEmail !== 'boolean') return Response.json({ error: 'Choose whether to show your email.' }, { status: 400 });
    data.showEmail = input.showEmail;
  }
  if (Object.hasOwn(input, 'showPhone')) {
    if (typeof input.showPhone !== 'boolean') return Response.json({ error: 'Choose whether to show your phone number.' }, { status: 400 });
    data.showPhone = input.showPhone;
  }
  if (Object.hasOwn(input, 'location')) {
    const parsedLocation = parseCustomerLocation(input.location);
    if (!parsedLocation.ok) return Response.json({ error: parsedLocation.error }, { status: 400 });
    for (const field of locationFields) data[field] = parsedLocation.location?.[field] || null;
  }
  if (Object.hasOwn(input, 'showLocation')) {
    if (typeof input.showLocation !== 'boolean') return Response.json({ error: 'Choose whether to show your location.' }, { status: 400 });
    data.showLocation = input.showLocation;
  }
  if (!Object.keys(data).length) return Response.json({ error: 'There are no account settings to update.' }, { status: 400 });

  try {
    const database = createDatabaseClient();
    const account = await database.platformAccount.findUnique({
      where: { id: actor.userId },
      select: {
        email: true, phoneE164: true,
        continent: true, region: true, country: true, countryRegion: true, county: true, subCounty: true, ward: true,
      },
    });
    if (!account) return Response.json({ error: 'Account could not be found.' }, { status: 404 });
    if (data.showEmail && !account.email) return Response.json({ error: 'Add an email address before making it public.' }, { status: 400 });
    if (data.showPhone && !account.phoneE164) return Response.json({ error: 'Add a phone number before making it public.' }, { status: 400 });
    if (data.showLocation) {
      const locationForPublic = Object.hasOwn(input, 'location')
        ? parseCustomerLocation(input.location)
        : parseCustomerLocation(account);
      if (!locationForPublic.ok || !locationForPublic.location) {
        return Response.json({ error: 'Add a location before making it public.' }, { status: 400 });
      }
    }

    const updated = await database.platformAccount.update({
      where: { id: actor.userId },
      data,
      select: {
        username: true, avatarUrl: true, bio: true, email: true, phoneE164: true, showEmail: true, showPhone: true, showLocation: true,
        continent: true, region: true, country: true, countryRegion: true, county: true, subCounty: true, ward: true,
      },
    });
    const { showLocation, ...profile } = updated;
    return Response.json({
      profile: {
        ...profile,
        location: Object.fromEntries(locationFields.map((field) => [field, updated[field] ?? ''])),
        showLocation,
      },
    }, { headers: { 'cache-control': 'no-store' } });
  } catch (error) {
    if (isRecord(error) && error.code === 'P2002') {
      return Response.json({ error: 'That username is unavailable. Choose another one.' }, { status: 409 });
    }
    return Response.json({ error: 'Account settings could not be saved. Please retry.' }, { status: 500 });
  }
}
