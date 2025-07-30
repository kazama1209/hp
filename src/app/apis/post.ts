import { microCmsClient } from './clients/microCmsClient';
import { MicroCMSListResponse } from 'microcms-js-sdk';
import { Post } from '@/app/shared/types/post';

export async function fetchPosts(page: number = 1, limit: number = 6): Promise<MicroCMSListResponse<Post>> {
  const offset = (page - 1) * limit;

  return microCmsClient.get({
    endpoint: 'posts',
    queries: {
      offset,
      limit,
      orders: '-publishedAt',
    },
  });
}

export async function fetchPost(id: string): Promise<Post | null> {
  return microCmsClient.get({
    endpoint: 'posts',
    contentId: id,
  });
}
