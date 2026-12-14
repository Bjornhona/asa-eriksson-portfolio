import type { Metadata } from "next";

/** Placeholder route — see ../page.tsx. Kept out of the index for now. */
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

const BlogPostPage = () => {
  return <div>BlogPostPage</div>;
};

export default BlogPostPage;
