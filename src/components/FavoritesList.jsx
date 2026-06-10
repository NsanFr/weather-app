import '../styles/FavoritesList.css';

export default function FavoritesList({ favorites, onSelectFavorite, onDeleteFavorite }) {
  return (
    <div className="favorites-container">
      <h3>⭐ Favorites ({favorites.length})</h3>
      {favorites.length === 0 ? (
        <p className="empty-message">No favorites yet. Add one!</p>
      ) : (
        <div className="favorites-list">
          {favorites.map((city, index) => (
            <div key={index} className="favorite-item">
              <button
                onClick={() => onSelectFavorite(city)}
                className="favorite-name"
              >
                {city}
              </button>
              <button
                onClick={() => onDeleteFavorite(city)}
                className="delete-btn"
                title="Remove from favorites"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
