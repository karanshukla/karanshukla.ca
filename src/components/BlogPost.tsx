import { useMemo } from 'react';
import { Link, useParams } from 'react-router';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Separator, Window } from '@bruceblay/materia-ui';
import { usePageTitle } from '../hooks/CommonHooks';
import { blogPosts } from '../helpers/blogHelpers';

const BackLink = () => (
  <Link to="/blog" className="back-link" aria-label="back to blog">
    &lt; back
  </Link>
);

function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = useMemo(() => blogPosts.find((p) => p.slug === slug), [slug]);

  usePageTitle(post?.title ?? 'not found');

  if (!post) {
    return (
      <div className="page">
        <p className="muted">post not found.</p>
        <div>
          <BackLink />
        </div>
      </div>
    );
  }

  const formattedDate = new Date(post.date).toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });

  return (
    <div className="page">
      <Window className="panel">
        <div className="post-header">
          <BackLink />
          <div>
            <h1 className="post-title">{post.title}</h1>
            {post.date && <p className="muted small">{formattedDate}</p>}
          </div>
        </div>

        <Separator />

        <div className="post-body">
          <Markdown remarkPlugins={[remarkGfm]}>{post.content}</Markdown>
        </div>
      </Window>
    </div>
  );
}

export default BlogPost;
