import fs from 'node:fs';
import path from 'node:path';
import { createDatabaseClient } from '../packages/database/src/index.ts';

function loadRootEnv() {
  const envPath = path.join(process.cwd(), '.env.local');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/u)) {
    const match = line.match(/^([A-Z][A-Z0-9_]*)=(.*)$/u);
    if (!match || process.env[match[1]]) continue;
    process.env[match[1]] = match[2].replace(/^"(.*)"$/u, '$1').replace(/^'(.*)'$/u, '$1');
  }
}

loadRootEnv();

const action = process.argv[2] === 'remove' ? 'remove' : 'seed';
if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is required');

const database = createDatabaseClient();

if (action === 'remove') {
  const removed = await database.socialFeedPost.deleteMany({ where: { isDemo: true } });
  console.log(`Removed ${removed.count} demo Social Feed posts.`);
  await database.$disconnect();
  process.exit(0);
}

await database.socialFeedPost.deleteMany({ where: { isDemo: true } });

const posts = [
  ['health', 'product', 'Biashari Care kit', 'A practical first-aid kit for homes and small teams.', 2800],
  ['education-training', 'course', 'Digital skills course', 'Learn practical computer and online work skills in 8 weeks.', 8500],
  ['agriculture', 'produce', 'Fresh Sukuma wiki', 'Fresh farm produce available in bulk around Nairobi.', 40],
  ['beauty-personal-care', 'service', 'Natural hair care', 'Book a wash, treatment and protective styling session.', 1800],
  ['hospitality', 'article', 'Weekend stay guide', 'A simple guide to planning a relaxed weekend outside Nairobi.'],
  ['travel-leisure', 'event', 'Nairobi weekend escape', 'A guided Saturday trip with transport and a local host.'],
  ['clothing-footwear', 'product', 'Handmade leather sandals', 'Comfortable everyday sandals made in Kenya.', 3200],
  ['food-dining', 'product', 'Family lunch pack', 'A freshly prepared lunch pack for family sharing.', 1650],
  ['real-estate', 'property', 'Two-bedroom apartment', 'A furnished apartment near transport and shopping.'],
  ['furniture-home-decor', 'product', 'Solid wood desk', 'A compact desk designed for home study and work.'],
  ['home-appliances-kitchenware', 'product', 'Energy-saving blender', 'A durable kitchen blender for everyday family meals.'],
  ['home-improvement-services', 'service', 'Home repairs', 'Plumbing and electrical repairs arranged by local professionals.'],
  ['hardware-construction', 'product', 'Builder supply bundle', 'Essential tools and fittings for a small construction job.'],
  ['technology-electronics', 'product', 'Refurbished laptop', 'A tested and warranty-backed laptop for study and work.'],
  ['sports-fitness', 'service', 'Beginner fitness plan', 'A friendly 6-week plan for new gym members.'],
  ['professional-services', 'article', 'Small business essentials', 'A plain-language guide to contracts, records and customer care.'],
  ['events-entertainment', 'event', 'Community music evening', 'Live acoustic music and family-friendly performances.'],
  ['fintech-financial-services', 'article', 'Understand mobile money fees', 'A clear guide to common transaction fees and limits.'],
  ['automotive-transport', 'service', 'Vehicle inspection', 'A pre-purchase inspection by a qualified local mechanic.'],
  ['media-marketing-creative', 'service', 'Brand content package', 'Photography and short videos for small businesses.'],
  ['health', 'service', 'Free community screening', 'Basic health screening and referrals from a verified facility.'],
  ['education-training', 'job', 'Part-time computer tutor', 'A local learning centre is hiring an evening computer tutor.'],
  ['agriculture', 'equipment', 'Small irrigation pump', 'A fuel-efficient pump for a small farm or greenhouse.'],
  ['beauty-personal-care', 'product', 'Shea skin set', 'A simple skincare set made for sensitive skin.'],
  ['hospitality', 'service', 'Village guesthouse stay', 'A calm overnight stay with breakfast included.'],
  ['travel-leisure', 'article', 'Travel safely', 'Practical tips for local day trips and longer journeys.'],
  ['clothing-footwear', 'user_post', 'Community style update', 'A local maker sharing a new clothing collection.'],
  ['food-dining', 'service', 'Office catering', 'Fresh lunch catering for meetings and team events.'],
  ['technology-electronics', 'job', 'IT support assistant', 'A growing retailer is hiring an entry-level IT assistant.'],
  ['sports-fitness', 'event', 'Saturday community run', 'A short, friendly route for beginners and experienced runners.'],
];

const now = Date.now();
let created = 0;
for (let index = 0; index < posts.length; index += 1) {
  const [category, cardType, title, body, price] = posts[index];
  const authorKind = cardType === 'user_post' ? 'user' : 'business';
  await database.socialFeedPost.create({
    data: {
      id: `demo-social-${String(index + 1).padStart(2, '0')}`,
      authorId: `demo-author-${(index % 10) + 1}`,
      authorKind,
      authorName: authorKind === 'user'
        ? ['Amina N.', 'Brian O.', 'Cecilia M.', 'David K.', 'Esther W.'][index % 5]
        : ['BidhaaLink Demo Health', 'Soma Centre', 'Green Fields Kenya', 'Glow Studio', 'Nairobi Stays'][index % 5],
      authorVerified: authorKind === 'business',
      businessId: authorKind === 'business' ? `demo-business-${(index % 10) + 1}` : null,
      cardType,
      format: 'text',
      category,
      title,
      body,
      ...(typeof price === 'number' ? { price, currency: 'KES' } : {}),
      locationLabel: ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret'][index % 5],
      visibility: 'public',
      status: 'published',
      isDemo: true,
      createdAt: new Date(now - index * 18 * 60 * 1000),
      updatedAt: new Date(now - index * 18 * 60 * 1000),
    },
  });
  created += 1;
}

console.log(`Seeded ${created} demo Social Feed posts.`);
await database.$disconnect();
