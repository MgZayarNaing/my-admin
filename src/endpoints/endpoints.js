export const API_BASE_URL = 'https://popcorn.fothubtv.com/api';
export const IMAGE_BASE_URL = 'https://popcorn.fothubtv.com';

export const ENDPOINT = {
  // 🔐 Authentication & Users
  AUTH: {
    LOGIN: `${API_BASE_URL}/login/`,
    REGISTER: `${API_BASE_URL}/register/`,
    TOKEN_REFRESH: `${API_BASE_URL}/token/refresh/`,
  },
  
  USERS: {
    LIST: `${API_BASE_URL}/users_list/`,
    DETAIL: (id) => `${API_BASE_URL}/users_detail/${id}/`,
    UPDATE: (id) => `${API_BASE_URL}/users_update/${id}/`,
    DELETE: (id) => `${API_BASE_URL}/users_delete/${id}/`,
    DELETE_ALL: `${API_BASE_URL}/users_delete_all/`,
  },

  // 🎬 Movies
  MOVIES: {
    LIST: `${API_BASE_URL}/movies_list/`,
    TRENDING: `${API_BASE_URL}/movies/trending/`,
    SEARCH: `${API_BASE_URL}/movies/search/`,
    CREATE: `${API_BASE_URL}/movies_create/`,
    DETAIL: (movieUuid) => `${API_BASE_URL}/movies_detail/${movieUuid}/`,
    UPDATE: (id) => `${API_BASE_URL}/movies_update/${id}/`,
    DELETE: (id) => `${API_BASE_URL}/movies_delete/${id}/`,
    DELETE_ALL: `${API_BASE_URL}/movies_delete_all/`,
    PLAY_VIDEO: (videoId) => `${API_BASE_URL}/movies/video/${videoId}/`, // get-play-url
  },

  // 📺 Series, Seasons & Episodes
  SERIES: {
    LIST: `${API_BASE_URL}/series_list/`,
    CREATE: `${API_BASE_URL}/series_create/`,
    DETAIL: (id) => `${API_BASE_URL}/series_detail/${id}/`,
    UPDATE: (id) => `${API_BASE_URL}/series_update/${id}/`,
    DELETE: (id) => `${API_BASE_URL}/series_delete/${id}/`,
    DELETE_ALL: `${API_BASE_URL}/series_delete_all/`,
  },

  SEASONS: {
    LIST: `${API_BASE_URL}/season_list/`,
    CREATE: `${API_BASE_URL}/season_create/`,
    DETAIL: (id) => `${API_BASE_URL}/season_detail/${id}/`,
    UPDATE: (id) => `${API_BASE_URL}/season_update/${id}/`,
    DELETE: (id) => `${API_BASE_URL}/season_delete/${id}/`,
    DELETE_ALL: `${API_BASE_URL}/season_delete_all/`,
  },

  EPISODES: {
    LIST: `${API_BASE_URL}/episode_list/`,
    CREATE: `${API_BASE_URL}/episode_create/`,
    DETAIL: (id) => `${API_BASE_URL}/episode_detail/${id}/`,
    UPDATE: (id) => `${API_BASE_URL}/episode_update/${id}/`,
    DELETE: (id) => `${API_BASE_URL}/episode_delete/${id}/`,
    DELETE_ALL: `${API_BASE_URL}/episode_delete_all/`,
  },

  // 📹 Movie Videos (Links)
  MOVIE_VIDEOS: {
    LIST: `${API_BASE_URL}/movie_video_list/`,
    CREATE: `${API_BASE_URL}/movie_video_create/`,
    DETAIL: (id) => `${API_BASE_URL}/movie_video_detail/${id}/`,
    UPDATE: (id) => `${API_BASE_URL}/movie_video_update/${id}/`,
    DELETE: (id) => `${API_BASE_URL}/movie_video_delete/${id}/`,
    DELETE_ALL: `${API_BASE_URL}/movie_video_delete_all/`,
  },

  // 🖼️ Banners
  BANNERS: {
    LIST: `${API_BASE_URL}/banner_list/`,
    CREATE: `${API_BASE_URL}/banner_create/`,
    DETAIL: (id) => `${API_BASE_URL}/banner_detail/${id}/`,
    UPDATE: (id) => `${API_BASE_URL}/banner_update/${id}/`,
    DELETE: (id) => `${API_BASE_URL}/banner_delete/${id}/`,
    DELETE_ALL: `${API_BASE_URL}/banner_delete_all/`,
  },

  // 🌍 Countries
  COUNTRIES: {
    LIST: `${API_BASE_URL}/country_list/`,
    CREATE: `${API_BASE_URL}/country_create/`,
    DETAIL: (id) => `${API_BASE_URL}/country_detail/${id}/`,
    UPDATE: (id) => `${API_BASE_URL}/country_update/${id}/`,
    DELETE: (id) => `${API_BASE_URL}/country_delete/${id}/`,
    DELETE_ALL: `${API_BASE_URL}/country_delete_all/`,
  },

  // 🏷️ Genres
  GENRES: {
    LIST: `${API_BASE_URL}/genre_list/`,
    CREATE: `${API_BASE_URL}/genre_create/`,
    DETAIL: (id) => `${API_BASE_URL}/genre_detail/${id}/`,
    UPDATE: (id) => `${API_BASE_URL}/genre_update/${id}/`,
    DELETE: (id) => `${API_BASE_URL}/genre_delete/${id}/`,
    DELETE_ALL: `${API_BASE_URL}/genre_delete_all/`,
  },

  // 🎬 Directors
  DIRECTORS: {
    LIST: `${API_BASE_URL}/director_list/`,
    CREATE: `${API_BASE_URL}/director_create/`,
    DETAIL: (id) => `${API_BASE_URL}/director_detail/${id}/`,
    UPDATE: (id) => `${API_BASE_URL}/director_update/${id}/`,
    DELETE: (id) => `${API_BASE_URL}/director_delete/${id}/`,
    DELETE_ALL: `${API_BASE_URL}/director_delete_all/`,
  },

  // 🎭 Casts (Actors)
  CASTS: {
    LIST: `${API_BASE_URL}/cast_list/`,
    CREATE: `${API_BASE_URL}/cast_create/`,
    DETAIL: (id) => `${API_BASE_URL}/cast_detail/${id}/`,
    UPDATE: (id) => `${API_BASE_URL}/cast_update/${id}/`,
    DELETE: (id) => `${API_BASE_URL}/cast_delete/${id}/`,
    DELETE_ALL: `${API_BASE_URL}/cast_delete_all/`,
  },

  // 🌟 Premieres
  PREMIERES: {
    LIST: `${API_BASE_URL}/premiere_list/`,
    CREATE: `${API_BASE_URL}/premiere_create/`,
    DETAIL: (id) => `${API_BASE_URL}/premiere_detail/${id}/`,
    UPDATE: (id) => `${API_BASE_URL}/premiere_update/${id}/`,
    DELETE: (id) => `${API_BASE_URL}/premiere_delete/${id}/`,
    DELETE_ALL: `${API_BASE_URL}/premiere_delete_all/`,
  },

  // ⭐ Ratings
  RATINGS: {
    LIST: `${API_BASE_URL}/rating_list/`,
    CREATE: `${API_BASE_URL}/rating_create/`,
    DETAIL: (id) => `${API_BASE_URL}/rating_detail/${id}/`,
    UPDATE: (id) => `${API_BASE_URL}/rating_update/${id}/`,
    DELETE: (id) => `${API_BASE_URL}/rating_delete/${id}/`,
    DELETE_ALL: `${API_BASE_URL}/rating_delete_all/`,
  },

  // 🔐 Permissions & Groups
  PERMISSIONS: {
    LIST: `${API_BASE_URL}/permissions/`,
  },
  
  GROUPS: {
    LIST: `${API_BASE_URL}/groups_list/`,
    CREATE: `${API_BASE_URL}/groups_create/`,
    DETAIL: (id) => `${API_BASE_URL}/groups_detail/${id}/`,
    UPDATE: (id) => `${API_BASE_URL}/groups_update/${id}/`,
    DELETE: (id) => `${API_BASE_URL}/groups_delete/${id}/`,
    DELETE_ALL: `${API_BASE_URL}/groups_delete_all/`,
  },

  // 🛠️ Mobile Apps Features (Favorites & Notifications)
  FAVORITES: `${API_BASE_URL}/favorites/`,
  FCM: {
    REGISTER_DEVICE: `${API_BASE_URL}/fcm-devices/`,
    SEND_ADMIN: `${API_BASE_URL}/fcm-send-admin/`,
  }
};