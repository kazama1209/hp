export type Post = {
  id: string;
  title: string;
  content: string;
  publishedAt: string;
  thumbnailImage: {
    url: string;
    height: number;
    width: number;
  };
};
