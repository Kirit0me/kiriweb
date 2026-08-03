// app/blog/page.jsx
import { getAllBlogs } from '@/lib/md';
import BlogFilterUI from '@/components/BlogFilterUI';

export const metadata = {
  title: 'Blog // kirit0me',
  description: 'Technical logs, CTF writeups & personal notes.',
};

export default function BlogPage() {
  // Fetch posts on the server side
  const posts = getAllBlogs();

  return <BlogFilterUI posts={posts} />;
}