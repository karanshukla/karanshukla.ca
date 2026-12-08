import { Window } from '@bruceblay/materia-ui';
import { Link } from 'react-router';
import { usePageTitle } from '../hooks/CommonHooks';
import { blogPosts } from '../helpers/blogHelpers';

function BlogContent() {
  usePageTitle('blog');
  return (
    <div className="page">
      {blogPosts.length === 0 ? (
        <p className="muted">no posts yet.</p>
      ) : (
        blogPosts.map((post) => (
          <Link key={post.slug} to={`/blog/${post.slug}`} className="post-link">
            <Window className="panel">
              <h2 className="panel-title post-link-title">{post.title}</h2>
              {post.date && <p className="muted small">{post.date}</p>}
              {post.description && <p>{post.description}</p>}
            </Window>
          </Link>
        ))
      )}
    </div>
  );
}

export default BlogContent;
