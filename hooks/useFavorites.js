import { useSnapshot } from 'valtio';
import { store } from '@/globalState';
import { actions } from '@/actions';

const useFavorites = (eventId) => {
  const { favorites } = useSnapshot(store);

  const toggleLike = (id = eventId) => {
    actions.setFavorites(favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites, id])
  }

  const getLike = (id = eventId) => {
    return id ? favorites.some(item => item === id) : false;
  }

  const eventsMapper = (events) => {
    if (!events.length) {
      const isFavorite = favorites.some(item => item === events.id)
      return {...events, favorites: isFavorite}
    }

    return events.map(event => {
      const isFavorite = favorites.some(item => item === event.id)
      return {...event, favorites: isFavorite}
    })
  }

  return {
    toggleLike,
    eventsMapper,
    favorites,
    getLike
  }
}

export default useFavorites;