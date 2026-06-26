import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { getAllPosts } from '../api/blog';

function Blog() {
  const { t } = useTranslation();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await getAllPosts();
        setPosts(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const getYoutubeId = (url) => {
    const match = url?.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/);
    return match ? match[1] : null;
  };

  if (loading) return <p style={styles.loading}>{t('common.loading')}</p>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>{t('blog.title')}</h1>
      {posts.length === 0 ? (
        <p style={styles.noResults}>Nu există articole momentan.</p>
      ) : (
        <div style={styles.list}>
          {posts.map(post => (
            <div key={post.id} style={styles.card}>
              {post.image_url && (
                <img
                  src={post.image_url}
                  alt={post.title}
                  style={styles.image}
                />
              )}
              <div style={styles.cardBody}>
                <div style={styles.meta}>
                  <span style={styles.author}>{post.teacher_name}</span>
                  <span style={styles.instrument}>{post.instrument}</span>
                  <span style={styles.date}>
                    {new Date(post.created_at).toLocaleDateString('ro-RO')}
                  </span>
                </div>
                <h2 style={styles.postTitle}>{post.title}</h2>
                <p style={styles.content}>
                  {expanded === post.id
                    ? post.content
                    : post.content.substring(0, 200) + '...'}
                </p>
                {post.video_url && expanded === post.id && (
                  <div style={styles.videoWrapper}>
                    {getYoutubeId(post.video_url) ? (
                      <iframe
                        style={styles.iframe}
                        src={`https://www.youtube.com/embed/${getYoutubeId(post.video_url)}`}
                        title={post.title}
                        allowFullScreen
                      />
                    ) : (
                      <a href={post.video_url} target="_blank" rel="noreferrer">
                        {post.video_url}
                      </a>
                    )}
                  </div>
                )}
                <button
                  style={styles.readMore}
                  onClick={() => setExpanded(expanded === post.id ? null : post.id)}
                >
                  {expanded === post.id ? 'Închide' : t('blog.readMore')}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '40px 20px',
  },
  title: {
    fontSize: '26px',
    color: '#1A1512',
    marginBottom: '32px',
    fontFamily: "'Fraunces', serif",
    fontWeight: '500',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  card: {
    background: '#FFFFFF',
    borderRadius: '8px',
    border: '1px solid #E8DFD3',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '220px',
    objectFit: 'cover',
  },
  cardBody: {
    padding: '24px',
  },
  meta: {
    display: 'flex',
    gap: '12px',
    marginBottom: '12px',
    flexWrap: 'wrap',
  },
  author: {
    fontWeight: '500',
    color: '#1A1512',
    fontSize: '14px',
  },
  instrument: {
    color: '#A8431F',
    fontSize: '14px',
  },
  date: {
    color: '#9C9082',
    fontSize: '13px',
    marginLeft: 'auto',
  },
  postTitle: {
    fontSize: '19px',
    color: '#1A1512',
    marginBottom: '12px',
    fontFamily: "'Fraunces', serif",
    fontWeight: '500',
  },
  content: {
    color: '#5C5247',
    lineHeight: '1.7',
    marginBottom: '16px',
  },
  videoWrapper: {
    marginBottom: '16px',
  },
  iframe: {
    width: '100%',
    height: '300px',
    borderRadius: '6px',
    border: 'none',
  },
  readMore: {
    backgroundColor: 'transparent',
    color: '#A8431F',
    border: '1px solid #A8431F',
    padding: '8px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  loading: {
    textAlign: 'center',
    padding: '60px',
    color: '#5C5247',
  },
  noResults: {
    textAlign: 'center',
    color: '#5C5247',
  },
};

export default Blog;