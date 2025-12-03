// API 설정
const API_KEY = '89cbaad6264f69accc148d9599275054';
const API_URL = 'https://api.themoviedb.org/3/movie/now_playing';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

// DOM 요소
const moviesContainer = document.getElementById('moviesContainer');
const header = document.querySelector('.header');

// 스크롤 시 헤더 배경 변경
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// 영화 데이터 가져오기
async function fetchMovies() {
    try {
        // 로딩 상태 표시
        moviesContainer.innerHTML = '<div class="loading">영화 정보를 불러오는 중...</div>';

        const response = await fetch(`${API_URL}?api_key=${API_KEY}&language=ko-KR&page=1`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.results && data.results.length > 0) {
            displayMovies(data.results);
        } else {
            showError('영화 정보를 찾을 수 없습니다.');
        }
    } catch (error) {
        console.error('영화 데이터를 가져오는 중 오류 발생:', error);
        showError('영화 정보를 불러오는 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    }
}

// 영화 카드 표시
function displayMovies(movies) {
    moviesContainer.innerHTML = '';

    movies.forEach(movie => {
        const movieCard = createMovieCard(movie);
        moviesContainer.appendChild(movieCard);
    });
}

// 영화 카드 생성
function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';

    // 포스터 이미지 URL
    const posterPath = movie.poster_path 
        ? `${IMAGE_BASE_URL}${movie.poster_path}` 
        : 'https://via.placeholder.com/500x750?text=No+Image';

    // 날짜 포맷팅
    const releaseDate = movie.release_date 
        ? new Date(movie.release_date).getFullYear()
        : '날짜 미상';

    card.innerHTML = `
        <img 
            src="${posterPath}" 
            alt="${movie.title}" 
            class="movie-poster"
            loading="lazy"
            onerror="this.src='https://via.placeholder.com/500x750?text=Image+Error'"
        >
        <div class="movie-info">
            <h3 class="movie-title">${movie.title}</h3>
            <p class="movie-release">${releaseDate}</p>
        </div>
    `;

    // 카드 클릭 이벤트 (선택사항)
    card.addEventListener('click', () => {
        console.log('영화 선택:', movie.title);
        // 여기에 영화 상세 페이지로 이동하는 로직을 추가할 수 있습니다
    });

    return card;
}

// 에러 메시지 표시
function showError(message) {
    moviesContainer.innerHTML = `<div class="error">${message}</div>`;
}

// 페이지 로드 시 영화 데이터 가져오기
document.addEventListener('DOMContentLoaded', () => {
    fetchMovies();
});

