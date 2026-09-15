import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Card from '../../components/Card/Card';
import './ActorDetails.css';

const token = import.meta.env.VITE_TMDB_TOKEN;

function ActorDetails() {
  const { id } = useParams();
  const [actor, setActor] = useState(null);
  const [credits, setCredits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);

    async function fetchActorData() {
      try {
        const [personRes, creditsRes] = await Promise.all([
          fetch(`https://api.themoviedb.org/3/person/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
          }),
          fetch(`https://api.themoviedb.org/3/person/${id}/combined_credits`, {
            headers: { Authorization: `Bearer ${token}` }
          })
        ]);

        const personData = await personRes.json();
        const creditsData = await creditsRes.json();

        setActor(personData);

        const uniqueMap = new Map();
        (creditsData.cast || []).forEach((item) => {
          if (item.poster_path && !uniqueMap.has(item.id)) {
            uniqueMap.set(item.id, item);
          }
        });

        const sorted = Array.from(uniqueMap.values())
          .sort((a, b) => b.popularity - a.popularity)
          .slice(0, 12);

        setCredits(sorted);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchActorData();
  }, [id]);

  if (loading) return <div className="loading-spinner">Loading...</div>;
  if (!actor) return <div className="page">Actor not found.</div>;

  return (
    <div className="actor-page-container">
      {/* Left Sidebar: Photo & Meta */}
      <aside className="actor-sidebar">
        <div className="actor-image-wrapper">
          <img
            src={
              actor.profile_path
                ? `https://image.tmdb.org/t/p/w500${actor.profile_path}`
                : 'https://placehold.co/500x750?text=No+Photo'
            }
            alt={actor.name}
          />
        </div>

        <div className="actor-quick-info">
          <h3>Personal Info</h3>
          <div className="info-group">
            <span className="info-label">Known For</span>
            <span className="info-value">{actor.known_for_department || 'Acting'}</span>
          </div>
          {actor.birthday && (
            <div className="info-group">
              <span className="info-label">Born</span>
              <span className="info-value">{actor.birthday}</span>
            </div>
          )}
          {actor.place_of_birth && (
            <div className="info-group">
              <span className="info-label">Place of Birth</span>
              <span className="info-value">{actor.place_of_birth}</span>
            </div>
          )}
        </div>
      </aside>

      {/* Right Content Area: Bio & Credits */}
      <main className="actor-main-content">
        <h1 className="actor-name">{actor.name}</h1>

        <section className="bio-section">
          <h2>Biography</h2>
          <p className="bio-text">
            {actor.biography || 'No biography available for this actor.'}
          </p>
        </section>

        <section className="credits-section">
          <h2>Known For</h2>
          <div className="credits-row">
            {credits.map((item) => (
              <div key={`${item.id}-${item.media_type}`} className="credit-card-item">
                <Card
                  id={item.id}
                  title={item.title}
                  name={item.name}
                  poster_path={item.poster_path}
                  release_date={item.release_date || item.first_air_date}
                  vote_average={item.vote_average}
                  media_type={item.media_type}
                />
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default ActorDetails;