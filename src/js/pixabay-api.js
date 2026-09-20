import axios from 'axios';

const BASE_URL = 'https://pixabay.com/api/';

// Register at https://pixabay.com/api/docs/ and paste your own key here
const API_KEY = '57667249-14f1ef6221ae19d0d12b03187';

export function getImagesByQuery(query) {
  const params = {
    key: API_KEY,
    q: query,
    image_type: 'photo',
    orientation: 'horizontal',
    safesearch: true,
  };

  return axios.get(BASE_URL, { params }).then(response => response.data);
}