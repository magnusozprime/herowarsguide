import { useState } from 'react';
import { Link } from 'react-router-dom';
import { POSTS, NEWS_TABS } from '../data/posts.js';

export default function NewsPage() {
  const [activeTab, setActiveTab] = useState('all');
  const filtered = activeTab === 'all' ? POSTS : POSTS.filter(p => p.cat_slug === activeTab);

  return (
    <>
      <div className="hwg-page-header">
        <div className="hwg-container">
          <h1>News &amp; Guides</h1>
          <p>Hero Wars Web guides, tier list updates, and event coverage</p>
        </div>
      </div>
      <div className="hwg-section">
        <div className="hwg-container">
          <div className="hwg-news-tabs">
            {NEWS_TABS.map(tab=>(
              <button key={tab.key} className={`news-tab-btn${activeTab===tab.key?' active':''}`} onClick={()=>setActiveTab(tab.key)}>{tab.label}</button>
            ))}
          </div>
          <div className="hwg-news-feed">
            {filtered.map(post=>(
              <Link key={post.id} to={`/guides/${post.slug}`} className="hwg-news-item">
                <div className="news-item__thumb">
                  <div className="news-item__thumb-placeholder">post thumbnail</div>
                  <span className="news-item__cat-badge">{post.category}</span>
                </div>
                <div className="news-item__body">
                  <time className="news-item__date">{post.date}</time>
                  <h3 className="news-item__title">{post.title}</h3>
                  <p className="news-item__excerpt">{post.excerpt}</p>
                  <span className="news-item__read-more">Read more →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
