import type { Metadata } from "next";

/**
 * Placeholder route. It is reachable, so it is indexable — keep it out of the
 * index until there is real content, and out of the sitemap (it is not listed
 * there). Remove `robots` once this ships for real.
 */
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

const BlogPage = () => {
  return <div>BlogPage</div>;
};

export default BlogPage;
