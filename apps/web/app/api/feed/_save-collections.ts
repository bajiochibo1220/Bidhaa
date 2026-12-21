import type { createDatabaseClient } from '@bidhaalink/database';
import {
  DEFAULT_FEED_SAVE_COLLECTIONS,
  normalizeFeedSaveCollectionName,
} from '../../../../../domains/social-platform/src/feed/index.ts';

type FeedSaveDatabase = ReturnType<typeof createDatabaseClient>;

export async function ensureFeedSaveCollections(database: FeedSaveDatabase, userId: string) {
  await database.socialFeedSaveCollection.createMany({
    data: DEFAULT_FEED_SAVE_COLLECTIONS.map(({ name, isDefault }) => ({
      id: crypto.randomUUID(),
      userId,
      name,
      isDefault,
    })),
    skipDuplicates: true,
  });
  return database.socialFeedSaveCollection.findMany({
    where: { userId },
    orderBy: [{ isDefault: 'desc' }, { createdAt: 'asc' }, { name: 'asc' }],
    select: { id: true, name: true, isDefault: true },
  });
}

export { normalizeFeedSaveCollectionName };
