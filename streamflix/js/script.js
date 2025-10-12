// ===================================
// EXERCICE 1 : Afficher/masquer sections
// ===================================

// Attendre que le DOM soit chargé
document.addEventListener('DOMContentLoaded', function() {
  
  // Sélectionner toutes les sections de films
  const movieSections = document.querySelectorAll('.movie-section');
  
  movieSections.forEach(section => {
    // Créer un bouton toggle
    const toggleBtn = document.createElement('button');
    toggleBtn.textContent = 'Masquer';
    toggleBtn.className = 'btn btn-sm btn-outline-secondary mb-3';
    
    // Insérer le bouton avant le titre de section
    const container = section.querySelector('.container');
    const firstChild = container.firstElementChild;
    container.insertBefore(toggleBtn, firstChild);
    
    // Ajouter l'événement click
    toggleBtn.addEventListener('click', function() {
      const moviesGrid = section.querySelector('.row');
      
      if (moviesGrid.style.display === 'none') {
        moviesGrid.style.display = '';
        toggleBtn.textContent = 'Masquer';
      } else {
        moviesGrid.style.display = 'none';
        toggleBtn.textContent = 'Afficher';
      }
    });
  });
});


// ===================================
// EXERCICE 2 : Compteur de films
// ===================================

document.addEventListener('DOMContentLoaded', function() {
  // Compter tous les films (cartes avec classe movie-card)
  const totalMovies = document.querySelectorAll('.movie-card').length;
  
  // Créer un élément pour afficher le compteur
  const counter = document.createElement('p');
  counter.textContent = `Catalogue : ${totalMovies} films disponibles`;
  counter.className = 'text-center mt-3';
  counter.style.color = '#999';
  counter.style.fontSize = '0.9rem';
  
  // Ajouter au footer
  const footer = document.querySelector('footer');
  footer.insertBefore(counter, footer.firstChild);
});


// ===================================
// EXERCICE 3 : Films vus
// ===================================

document.addEventListener('DOMContentLoaded', function() {
  // Sélectionner toutes les cartes de films
  const movieCards = document.querySelectorAll('.movie-card');
  
  movieCards.forEach(card => {
    card.addEventListener('click', function(event) {
      // Empêcher le clic sur le lien de rediriger
      if (!event.target.closest('a')) {
        this.classList.toggle('watched');
      }
    });
    
    // Ajouter un curseur pointer pour indiquer que c'est cliquable
    card.style.cursor = 'pointer';
  });
});


// ===================================
// EXERCICE 4 : Recherche
// ===================================

document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.querySelector('#search');
  
  if (searchInput) {
    searchInput.addEventListener('input', function() {
      const searchTerm = this.value.toLowerCase();
      const movieCards = document.querySelectorAll('.movie-card');
      let visibleCount = 0;
      
      movieCards.forEach(card => {
        const title = card.querySelector('.card-title').textContent.toLowerCase();
        
        if (title.includes(searchTerm)) {
          card.parentElement.style.display = 'block';
          visibleCount++;
        } else {
          card.parentElement.style.display = 'none';
        }
      });
      
      // Gérer le message "Aucun résultat"
      let noResultMsg = document.querySelector('.no-results-message');
      
      if (visibleCount === 0 && searchTerm !== '') {
        if (!noResultMsg) {
          noResultMsg = document.createElement('p');
          noResultMsg.className = 'no-results-message text-center text-muted mt-5';
          noResultMsg.textContent = 'Aucun film trouvé pour votre recherche.';
          document.querySelector('main').appendChild(noResultMsg);
        }
        noResultMsg.style.display = 'block';
      } else {
        if (noResultMsg) {
          noResultMsg.style.display = 'none';
        }
      }
    });
  }
});


// ===================================
// EXERCICE 5 : Modal (BONUS)
// ===================================

document.addEventListener('DOMContentLoaded', function() {
  // Créer la structure de la modal si elle n'existe pas
  if (!document.querySelector('#modal')) {
    const modalHTML = `
      <div id="modal" class="modal">
        <div class="modal-content">
          <span class="close">&times;</span>
          <div id="modal-body"></div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
  }
  
  const modal = document.querySelector('#modal');
  const modalBody = document.querySelector('#modal-body');
  const closeBtn = document.querySelector('.close');
  
  // Fonction pour ouvrir la modal
  function openModal(title, year, duration, rating, genres, image) {
    modalBody.innerHTML = `
      <div class="text-center">
        <img src="${image}" alt="${title}" class="img-fluid mb-3" style="max-height: 300px;">
        <h2>${title}</h2>
        <p><strong>${year}</strong> • ${duration} • ⭐ ${rating}</p>
        <p class="text-muted">${genres}</p>
        <button class="btn btn-danger mt-3">▶ Regarder</button>
      </div>
    `;
    modal.style.display = 'block';
  }
  
  // Fonction pour fermer la modal
  function closeModal() {
    modal.style.display = 'none';
  }
  
  // Event listener sur les cartes de films
  const movieCards = document.querySelectorAll('.movie-card');
  movieCards.forEach(card => {
    const link = card.querySelector('a');
    
    link.addEventListener('click', function(event) {
      event.preventDefault();
      
      const title = card.querySelector('.card-title').textContent;
      const badges = card.querySelectorAll('.badge');
      const year = badges[0]?.textContent || '';
      const duration = badges[1]?.textContent || '';
      const rating = badges[2]?.textContent || '';
      const genres = card.querySelector('.card-text')?.textContent || '';
      const image = card.querySelector('img').src;
      
      openModal(title, year, duration, rating, genres, image);
    });
  });
  
  // Fermer la modal
  closeBtn.addEventListener('click', closeModal);
  
  // Fermer au clic en dehors de la modal
  window.addEventListener('click', function(event) {
    if (event.target === modal) {
      closeModal();
    }
  });
});