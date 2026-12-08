import { Badge, Window } from '@bruceblay/materia-ui';
import { Link } from 'react-router';
import { blogPosts, readingMinutes } from '../helpers/blogHelpers';

function LatestPostWidget() {
  const [post] = blogPosts;

  return (
    <Window className="panel">
      <div className="panel-header">
        <span className="mako-label">latest post</span>
        {post && <Badge variant="yellow">{`${readingMinutes(post.content)} min read`}</Badge>}
      </div>

      {post ? (
        <>
          <h3 className="panel-title">
            <Link to={`/blog/${post.slug}`}>{post.title}</Link>
          </h3>
          {post.date && <p className="muted small">{post.date}</p>}
          {post.description && <p className="panel-grow">{post.description}</p>}
          <Link to="/blog">all posts →</Link>
        </>
      ) : (
        <p className="muted">no posts yet</p>
      )}
    </Window>
  );
}

export default LatestPostWidget;
