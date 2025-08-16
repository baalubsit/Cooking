// Sample data from the provided JSON
const sampleData = {
  recipes: [
    {
      id: "recipe_001",
      name: "Classic Spaghetti Carbonara",
      ingredients: ["400g spaghetti", "200g pancetta", "3 large eggs", "100g Parmesan cheese", "2 cloves garlic", "Black pepper", "Salt"],
      instructions: ["Cook spaghetti in salted boiling water", "Fry pancetta until crispy", "Whisk eggs with Parmesan", "Combine hot pasta with pancetta", "Add egg mixture off heat", "Toss until creamy", "Season and serve"],
      cookTime: "20 minutes",
      difficulty: "Medium",
      status: "completed",
      videoGenerated: true,
      youtubeUploaded: true,
      views: 1547
    },
    {
      id: "recipe_002", 
      name: "Chocolate Chip Cookies",
      ingredients: ["2¼ cups flour", "1 cup butter", "¾ cup brown sugar", "½ cup white sugar", "2 eggs", "2 tsp vanilla", "1 tsp baking soda", "1 tsp salt", "2 cups chocolate chips"],
      instructions: ["Preheat oven to 375°F", "Cream butter and sugars", "Beat in eggs and vanilla", "Mix in dry ingredients", "Fold in chocolate chips", "Drop onto baking sheets", "Bake 9-11 minutes"],
      cookTime: "25 minutes",
      difficulty: "Easy",
      status: "processing",
      videoGenerated: false,
      youtubeUploaded: false,
      views: 0
    },
    {
      id: "recipe_003",
      name: "Beef Stir Fry with Vegetables",
      ingredients: ["500g beef strips", "2 bell peppers", "1 onion", "2 carrots", "3 tbsp soy sauce", "2 tbsp oyster sauce", "1 tbsp cornstarch", "2 cloves garlic", "1 inch ginger", "2 tbsp oil"],
      instructions: ["Marinate beef with cornstarch", "Heat wok with oil", "Stir fry beef until browned", "Remove beef, add vegetables", "Stir fry vegetables until tender-crisp", "Return beef to wok", "Add sauces and toss", "Serve over rice"],
      cookTime: "30 minutes", 
      difficulty: "Medium",
      status: "imported",
      videoGenerated: false,
      youtubeUploaded: false,
      views: 0
    },
    {
      id: "recipe_004",
      name: "Fresh Garden Salad",
      ingredients: ["Mixed greens", "Cherry tomatoes", "Cucumber", "Red onion", "Carrots", "Olive oil", "Balsamic vinegar", "Salt", "Pepper"],
      instructions: ["Wash and dry greens", "Chop vegetables", "Combine in large bowl", "Whisk oil and vinegar", "Toss with dressing", "Season to taste", "Serve immediately"],
      cookTime: "15 minutes",
      difficulty: "Easy", 
      status: "completed",
      videoGenerated: true,
      youtubeUploaded: true,
      views: 892
    },
    {
      id: "recipe_005",
      name: "Homemade Pizza Margherita", 
      ingredients: ["Pizza dough", "Tomato sauce", "Fresh mozzarella", "Fresh basil", "Olive oil", "Salt", "Flour for dusting"],
      instructions: ["Preheat oven to 500°F", "Roll out pizza dough", "Spread tomato sauce", "Add torn mozzarella", "Drizzle with olive oil", "Bake 10-12 minutes", "Top with fresh basil", "Slice and serve"],
      cookTime: "35 minutes",
      difficulty: "Medium",
      status: "completed",
      videoGenerated: true,
      youtubeUploaded: false,
      views: 0
    },
    {
      id: "recipe_006",
      name: "Banana Pancakes",
      ingredients: ["2 ripe bananas", "2 eggs", "1 cup flour", "1 cup milk", "2 tbsp sugar", "2 tsp baking powder", "1 tsp vanilla", "Pinch of salt", "Butter for cooking"],
      instructions: ["Mash bananas in bowl", "Whisk in eggs and milk", "Add vanilla", "Mix dry ingredients separately", "Combine wet and dry ingredients", "Heat pan with butter", "Cook pancakes until bubbles form", "Flip and cook until golden"],
      cookTime: "20 minutes",
      difficulty: "Easy",
      status: "imported", 
      videoGenerated: false,
      youtubeUploaded: false,
      views: 0
    }
  ],
  
  analyticsData: {
    videosGenerated: [
      {month: "Jan", count: 12},
      {month: "Feb", count: 18},
      {month: "Mar", count: 25}, 
      {month: "Apr", count: 31},
      {month: "May", count: 28},
      {month: "Jun", count: 34}
    ],
    uploadSuccessRate: [
      {month: "Jan", success: 92, failed: 8},
      {month: "Feb", success: 95, failed: 5},
      {month: "Mar", success: 89, failed: 11},
      {month: "Apr", success: 97, failed: 3},
      {month: "May", success: 94, failed: 6},
      {month: "Jun", success: 98, failed: 2}
    ]
  },
  
  videoTemplates: [
    {id: "modern", name: "Modern Kitchen", description: "Clean, minimalist cooking show style"},
    {id: "rustic", name: "Rustic Home", description: "Warm, homey kitchen atmosphere"}, 
    {id: "professional", name: "Professional Chef", description: "High-end restaurant kitchen feel"},
    {id: "colorful", name: "Colorful & Fun", description: "Bright, engaging family-friendly style"},
    {id: "minimalist", name: "Minimalist", description: "Simple, clean, ingredient-focused"}
  ],
  
  voiceOptions: [
    {id: "sarah", name: "Sarah", gender: "Female", accent: "American", description: "Warm and friendly"},
    {id: "david", name: "David", gender: "Male", accent: "British", description: "Professional and clear"},
    {id: "maria", name: "Maria", gender: "Female", accent: "Spanish", description: "Energetic and passionate"},
    {id: "james", name: "James", gender: "Male", accent: "American", description: "Casual and approachable"}
  ]
};

// Application state
let currentPage = 'dashboard';
let selectedRecipe = null;
let generationQueue = [];
let uploadQueue = [];

// DOM elements - will be initialized after DOM loads
let navItems, pages, recipesGrid, recipeSelect, templateSelect, voiceSelect, generateVideoBtn, recipeModal, closeModalBtn, toastContainer;

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
  // Initialize DOM elements
  navItems = document.querySelectorAll('.nav-item');
  pages = document.querySelectorAll('.page');
  recipesGrid = document.getElementById('recipes-grid');
  recipeSelect = document.getElementById('recipe-select');
  templateSelect = document.getElementById('template-select');
  voiceSelect = document.getElementById('voice-select');
  generateVideoBtn = document.getElementById('generate-video-btn');
  recipeModal = document.getElementById('recipe-modal');
  closeModalBtn = document.getElementById('close-modal');
  toastContainer = document.getElementById('toast-container');

  // Initialize functionality
  initializeNavigation();
  populateRecipes();
  populateSelects();
  initializeModal();
  populateUploadQueue();
  
  // Add event listeners for buttons
  const importBtn = document.getElementById('import-recipes-btn');
  const bulkActionsBtn = document.getElementById('bulk-actions-btn');
  
  if (importBtn) {
    importBtn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      importRecipes();
    });
  }
  
  if (bulkActionsBtn) {
    bulkActionsBtn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      showBulkActions();
    });
  }
  
  if (generateVideoBtn) {
    generateVideoBtn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      generateVideo();
    });
  }
  
  // Initialize search functionality with proper event handling
  initializeSearch();
  
  // Initialize charts after a short delay to ensure page is visible
  setTimeout(() => {
    if (currentPage === 'analytics') {
      initializeCharts();
    }
  }, 100);
});

// Navigation functionality
function initializeNavigation() {
  if (!navItems || !pages) return;
  
  navItems.forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      const targetPage = this.getAttribute('data-page');
      if (targetPage) {
        navigateTo(targetPage);
      }
    });
  });
}

function navigateTo(pageName) {
  console.log('Navigating to:', pageName); // Debug log
  
  if (!navItems || !pages) return;
  
  // Update navigation active state
  navItems.forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('data-page') === pageName) {
      item.classList.add('active');
    }
  });
  
  // Update page visibility
  pages.forEach(page => {
    page.classList.remove('active');
    if (page.id === pageName) {
      page.classList.add('active');
    }
  });
  
  currentPage = pageName;
  
  // Initialize page-specific functionality
  if (pageName === 'analytics') {
    setTimeout(() => initializeCharts(), 100);
  }
}

// Search functionality
function initializeSearch() {
  const searchInput = document.querySelector('.search-input');
  const filterSelect = document.querySelector('.filter-select');
  
  if (searchInput) {
    // Remove any existing event listeners
    searchInput.removeEventListener('input', filterRecipes);
    searchInput.removeEventListener('click', handleSearchClick);
    
    // Add proper event listeners
    searchInput.addEventListener('input', debounce(filterRecipes, 300));
    searchInput.addEventListener('click', handleSearchClick);
    searchInput.addEventListener('focus', handleSearchClick);
  }
  
  if (filterSelect) {
    filterSelect.addEventListener('change', filterRecipes);
  }
}

function handleSearchClick(e) {
  e.stopPropagation();
  // Don't prevent default - allow normal input behavior
  // Focus on the input if not already focused
  if (document.activeElement !== e.target) {
    e.target.focus();
  }
}

// Recipe management
function populateRecipes() {
  if (!recipesGrid) return;
  
  recipesGrid.innerHTML = '';
  
  sampleData.recipes.forEach(recipe => {
    const recipeCard = createRecipeCard(recipe);
    recipesGrid.appendChild(recipeCard);
  });
}

function createRecipeCard(recipe) {
  const card = document.createElement('div');
  card.className = 'recipe-card';
  
  const statusClass = recipe.status.toLowerCase();
  const ingredientsCount = recipe.ingredients.length;
  
  card.innerHTML = `
    <div class="recipe-card__header">
      <h3 class="recipe-card__title">${recipe.name}</h3>
      <div class="recipe-card__meta">
        <span>⏱️ ${recipe.cookTime}</span>
        <span>📊 ${recipe.difficulty}</span>
        <span>🥘 ${ingredientsCount} ingredients</span>
      </div>
    </div>
    <div class="recipe-card__body">
      <p class="recipe-card__ingredients">
        ${recipe.ingredients.slice(0, 3).join(', ')}${recipe.ingredients.length > 3 ? '...' : ''}
      </p>
    </div>
    <div class="recipe-card__footer">
      <span class="status-badge ${statusClass}">${recipe.status}</span>
      <div class="recipe-actions">
        ${recipe.videoGenerated ? '<span class="status success">🎬</span>' : ''}
        ${recipe.youtubeUploaded ? '<span class="status success">📺</span>' : ''}
        ${recipe.views > 0 ? `<span class="views">${recipe.views} views</span>` : ''}
      </div>
    </div>
  `;
  
  // Add click handler for opening modal
  card.addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    openRecipeModal(recipe);
  });
  
  return card;
}

function filterRecipes() {
  const searchInput = document.querySelector('.search-input');
  const filterSelect = document.querySelector('.filter-select');
  
  const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
  const statusFilter = filterSelect ? filterSelect.value : '';
  
  const filteredRecipes = sampleData.recipes.filter(recipe => {
    const matchesSearch = recipe.name.toLowerCase().includes(searchTerm) ||
                         recipe.ingredients.some(ing => ing.toLowerCase().includes(searchTerm));
    const matchesStatus = !statusFilter || recipe.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });
  
  if (!recipesGrid) return;
  
  recipesGrid.innerHTML = '';
  filteredRecipes.forEach(recipe => {
    const recipeCard = createRecipeCard(recipe);
    recipesGrid.appendChild(recipeCard);
  });
}

function importRecipes() {
  showToast('Importing recipes from Google Sheets...', 'info');
  
  // Simulate API call delay
  setTimeout(() => {
    showToast('Successfully imported 3 new recipes!', 'success');
    
    // Add some new recipes to demonstrate
    const newRecipes = [
      {
        id: "recipe_007",
        name: "Chicken Caesar Salad",
        ingredients: ["Romaine lettuce", "Grilled chicken", "Parmesan cheese", "Croutons", "Caesar dressing"],
        instructions: ["Grill chicken breast", "Chop romaine lettuce", "Make Caesar dressing", "Combine ingredients", "Serve immediately"],
        cookTime: "25 minutes",
        difficulty: "Easy",
        status: "imported",
        videoGenerated: false,
        youtubeUploaded: false,
        views: 0
      }
    ];
    
    sampleData.recipes.push(...newRecipes);
    populateRecipes();
    populateRecipeSelect();
  }, 2000);
}

function showBulkActions() {
  showToast('Bulk actions panel opened', 'info');
  
  // Create a simple bulk actions interface
  const selectedRecipes = sampleData.recipes.filter(recipe => recipe.status === 'imported').slice(0, 3);
  
  if (selectedRecipes.length === 0) {
    showToast('No recipes available for bulk actions', 'info');
    return;
  }
  
  const message = `Found ${selectedRecipes.length} recipes ready for bulk video generation. Generate videos for all?`;
  
  if (confirm(message)) {
    showToast(`Starting bulk video generation for ${selectedRecipes.length} recipes...`, 'success');
    
    selectedRecipes.forEach((recipe, index) => {
      setTimeout(() => {
        const queueItem = {
          id: Date.now() + index,
          recipe: recipe,
          template: 'modern',
          voice: 'sarah',
          progress: 0,
          status: 'processing'
        };
        
        generationQueue.push(queueItem);
        simulateVideoGeneration(queueItem);
        recipe.status = 'processing';
      }, index * 500);
    });
    
    populateRecipes();
    updateGenerationQueue();
  }
}

// Video generation
function populateSelects() {
  populateRecipeSelect();
  populateTemplateSelect();
  populateVoiceSelect();
}

function populateRecipeSelect() {
  if (!recipeSelect) return;
  
  recipeSelect.innerHTML = '<option value="">Select a recipe...</option>';
  
  sampleData.recipes
    .filter(recipe => recipe.status !== 'processing')
    .forEach(recipe => {
      const option = document.createElement('option');
      option.value = recipe.id;
      option.textContent = recipe.name;
      recipeSelect.appendChild(option);
    });
    
  recipeSelect.addEventListener('change', function(e) {
    selectedRecipe = sampleData.recipes.find(r => r.id === e.target.value);
    updatePreview();
    if (generateVideoBtn) {
      generateVideoBtn.disabled = !selectedRecipe;
    }
  });
}

function populateTemplateSelect() {
  if (!templateSelect) return;
  
  sampleData.videoTemplates.forEach(template => {
    const option = document.createElement('option');
    option.value = template.id;
    option.textContent = `${template.name} - ${template.description}`;
    templateSelect.appendChild(option);
  });
}

function populateVoiceSelect() {
  if (!voiceSelect) return;
  
  sampleData.voiceOptions.forEach(voice => {
    const option = document.createElement('option');
    option.value = voice.id;
    option.textContent = `${voice.name} (${voice.gender}, ${voice.accent}) - ${voice.description}`;
    voiceSelect.appendChild(option);
  });
}

function updatePreview() {
  const previewElement = document.querySelector('.video-preview .preview-placeholder');
  if (!previewElement || !selectedRecipe) return;
  
  previewElement.innerHTML = `
    <span>🎬</span>
    <h4>${selectedRecipe.name}</h4>
    <p>Ready to generate video</p>
    <small>${selectedRecipe.cookTime} • ${selectedRecipe.difficulty}</small>
  `;
}

function generateVideo() {
  if (!selectedRecipe) return;
  
  const template = templateSelect ? templateSelect.value || 'modern' : 'modern';
  const voice = voiceSelect ? voiceSelect.value || 'sarah' : 'sarah';
  
  showToast(`Starting video generation for "${selectedRecipe.name}"`, 'info');
  
  // Add to generation queue
  const queueItem = {
    id: Date.now(),
    recipe: selectedRecipe,
    template,
    voice,
    progress: 0,
    status: 'processing'
  };
  
  generationQueue.push(queueItem);
  updateGenerationQueue();
  
  // Simulate video generation progress
  simulateVideoGeneration(queueItem);
  
  // Update recipe status
  selectedRecipe.status = 'processing';
  populateRecipes();
  populateRecipeSelect();
  
  // Reset form
  if (recipeSelect) recipeSelect.value = '';
  selectedRecipe = null;
  if (generateVideoBtn) generateVideoBtn.disabled = true;
  
  const previewElement = document.querySelector('.video-preview .preview-placeholder');
  if (previewElement) {
    previewElement.innerHTML = `
      <span>🎬</span>
      <p>Select a recipe to see preview</p>
    `;
  }
}

function simulateVideoGeneration(queueItem) {
  const interval = setInterval(() => {
    queueItem.progress += Math.random() * 15;
    
    if (queueItem.progress >= 100) {
      queueItem.progress = 100;
      queueItem.status = 'completed';
      
      // Update recipe
      const recipe = sampleData.recipes.find(r => r.id === queueItem.recipe.id);
      if (recipe) {
        recipe.status = 'completed';
        recipe.videoGenerated = true;
      }
      
      // Add to upload queue
      uploadQueue.push({
        id: queueItem.id,
        recipe: queueItem.recipe,
        status: 'pending',
        createdAt: new Date()
      });
      
      populateRecipes();
      populateRecipeSelect();
      populateUploadQueue();
      showToast(`Video generation completed for "${queueItem.recipe.name}"!`, 'success');
      
      clearInterval(interval);
      
      // Remove from generation queue after a delay
      setTimeout(() => {
        generationQueue = generationQueue.filter(item => item.id !== queueItem.id);
        updateGenerationQueue();
      }, 3000);
    }
    
    updateGenerationQueue();
  }, 1000);
}

function updateGenerationQueue() {
  const queueElement = document.getElementById('generation-queue');
  if (!queueElement) return;
  
  if (generationQueue.length === 0) {
    queueElement.innerHTML = '<p class="text-center" style="color: var(--color-text-secondary); margin: 0;">No videos currently generating</p>';
    return;
  }
  
  queueElement.innerHTML = '';
  
  generationQueue.forEach(item => {
    const queueItemElement = document.createElement('div');
    queueItemElement.className = `queue-item ${item.status}`;
    
    queueItemElement.innerHTML = `
      <div class="queue-item__info">
        <h4>${item.recipe.name}</h4>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${Math.min(item.progress, 100)}%;"></div>
        </div>
        <span class="progress-text">${item.status === 'completed' ? 'Completed!' : `Processing... ${Math.round(item.progress)}%`}</span>
      </div>
      <div class="queue-item__actions">
        ${item.status === 'processing' ? `<button class="btn btn--sm btn--outline" onclick="cancelGeneration(${item.id})">Cancel</button>` : ''}
      </div>
    `;
    
    queueElement.appendChild(queueItemElement);
  });
}

function cancelGeneration(itemId) {
  generationQueue = generationQueue.filter(item => item.id != itemId);
  updateGenerationQueue();
  showToast('Video generation cancelled', 'info');
}

// YouTube Integration
function populateUploadQueue() {
  const uploadQueueElement = document.getElementById('upload-queue');
  if (!uploadQueueElement) return;
  
  // Add some sample upload items if queue is empty
  if (uploadQueue.length === 0) {
    uploadQueue.push(
      {
        id: 1,
        recipe: sampleData.recipes[4], // Pizza Margherita
        status: 'pending',
        createdAt: new Date(Date.now() - 30 * 60 * 1000) // 30 minutes ago
      },
      {
        id: 2,
        recipe: sampleData.recipes[1], // Chocolate Chip Cookies
        status: 'uploading',
        progress: 45,
        createdAt: new Date(Date.now() - 10 * 60 * 1000) // 10 minutes ago
      }
    );
  }
  
  uploadQueueElement.innerHTML = '';
  
  if (uploadQueue.length === 0) {
    uploadQueueElement.innerHTML = '<p class="text-center" style="color: var(--color-text-secondary); margin: 0;">No pending uploads</p>';
    return;
  }
  
  uploadQueue.forEach(item => {
    const uploadItem = document.createElement('div');
    uploadItem.className = 'upload-item';
    
    const statusIcon = item.status === 'pending' ? '⏳' : 
                      item.status === 'uploading' ? '⬆️' : 
                      item.status === 'completed' ? '✅' : '❌';
    
    uploadItem.innerHTML = `
      <div class="upload-info">
        <h4>${statusIcon} ${item.recipe.name}</h4>
        <p style="margin: 4px 0 0 0; font-size: var(--font-size-sm); color: var(--color-text-secondary);">
          ${item.status === 'uploading' ? `Uploading... ${item.progress || 0}%` : 
            item.status.charAt(0).toUpperCase() + item.status.slice(1)}
        </p>
        ${item.status === 'uploading' ? `
          <div class="progress-bar" style="width: 200px; margin-top: 8px;">
            <div class="progress-fill" style="width: ${item.progress || 0}%;"></div>
          </div>
        ` : ''}
      </div>
      <div class="upload-actions">
        ${item.status === 'pending' ? 
          `<button class="btn btn--sm btn--primary" onclick="startUpload(${item.id})">Upload Now</button>` :
          item.status === 'uploading' ? 
          `<button class="btn btn--sm btn--outline" onclick="cancelUpload(${item.id})">Cancel</button>` :
          ''
        }
      </div>
    `;
    
    uploadQueueElement.appendChild(uploadItem);
  });
}

function startUpload(itemId) {
  const item = uploadQueue.find(i => i.id === itemId);
  if (!item) return;
  
  item.status = 'uploading';
  item.progress = 0;
  
  showToast(`Starting upload: "${item.recipe.name}"`, 'info');
  
  // Simulate upload progress
  const interval = setInterval(() => {
    item.progress += Math.random() * 20;
    
    if (item.progress >= 100) {
      item.progress = 100;
      item.status = 'completed';
      
      // Update recipe
      const recipe = sampleData.recipes.find(r => r.id === item.recipe.id);
      if (recipe) {
        recipe.youtubeUploaded = true;
        recipe.views = Math.floor(Math.random() * 1000) + 100;
      }
      
      populateRecipes();
      showToast(`Successfully uploaded "${item.recipe.name}" to YouTube!`, 'success');
      clearInterval(interval);
    }
    
    populateUploadQueue();
  }, 1500);
}

function cancelUpload(itemId) {
  const item = uploadQueue.find(i => i.id === itemId);
  if (!item) return;
  
  item.status = 'cancelled';
  populateUploadQueue();
  showToast('Upload cancelled', 'info');
}

// Modal functionality
function initializeModal() {
  if (!closeModalBtn || !recipeModal) return;
  
  closeModalBtn.addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    closeRecipeModal();
  });
  
  // Close on backdrop click
  recipeModal.addEventListener('click', function(e) {
    if (e.target === recipeModal || e.target.classList.contains('modal__backdrop')) {
      closeRecipeModal();
    }
  });
  
  // Close on escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && !recipeModal.classList.contains('hidden')) {
      closeRecipeModal();
    }
  });
}

function openRecipeModal(recipe) {
  if (!recipeModal) return;
  
  document.getElementById('modal-recipe-name').textContent = recipe.name;
  document.getElementById('modal-cook-time').textContent = recipe.cookTime;
  document.getElementById('modal-difficulty').textContent = recipe.difficulty;
  document.getElementById('modal-status').textContent = recipe.status;
  
  const ingredientsList = document.getElementById('modal-ingredients');
  ingredientsList.innerHTML = '';
  recipe.ingredients.forEach(ingredient => {
    const li = document.createElement('li');
    li.textContent = ingredient;
    ingredientsList.appendChild(li);
  });
  
  const instructionsList = document.getElementById('modal-instructions');
  instructionsList.innerHTML = '';
  recipe.instructions.forEach(instruction => {
    const li = document.createElement('li');
    li.textContent = instruction;
    instructionsList.appendChild(li);
  });
  
  // Set up generate button
  const generateFromModalBtn = document.getElementById('generate-from-modal-btn');
  generateFromModalBtn.onclick = function(e) {
    e.preventDefault();
    e.stopPropagation();
    closeRecipeModal();
    navigateTo('video-generation');
    setTimeout(() => {
      if (recipeSelect) {
        recipeSelect.value = recipe.id;
        selectedRecipe = recipe;
        updatePreview();
        if (generateVideoBtn) {
          generateVideoBtn.disabled = false;
        }
      }
    }, 100);
  };
  
  recipeModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeRecipeModal() {
  if (!recipeModal) return;
  
  recipeModal.classList.add('hidden');
  document.body.style.overflow = 'auto';
}

// Analytics charts
function initializeCharts() {
  initializeVideosChart();
  initializeSuccessChart();
}

function initializeVideosChart() {
  const ctx = document.getElementById('videosChart');
  if (!ctx) return;
  
  // Destroy existing chart if it exists
  if (window.videosChart) {
    window.videosChart.destroy();
  }
  
  window.videosChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: sampleData.analyticsData.videosGenerated.map(d => d.month),
      datasets: [{
        label: 'Videos Generated',
        data: sampleData.analyticsData.videosGenerated.map(d => d.count),
        backgroundColor: '#1FB8CD',
        borderColor: '#1FB8CD',
        borderWidth: 2,
        fill: false,
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
}

function initializeSuccessChart() {
  const ctx = document.getElementById('successChart');
  if (!ctx) return;
  
  // Destroy existing chart if it exists
  if (window.successChart) {
    window.successChart.destroy();
  }
  
  window.successChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: sampleData.analyticsData.uploadSuccessRate.map(d => d.month),
      datasets: [
        {
          label: 'Successful',
          data: sampleData.analyticsData.uploadSuccessRate.map(d => d.success),
          backgroundColor: '#1FB8CD'
        },
        {
          label: 'Failed',
          data: sampleData.analyticsData.uploadSuccessRate.map(d => d.failed),
          backgroundColor: '#FFC185'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top'
        }
      },
      scales: {
        x: {
          stacked: true
        },
        y: {
          stacked: true,
          beginAtZero: true
        }
      }
    }
  });
}

// Toast notifications
function showToast(message, type = 'info', duration = 4000) {
  if (!toastContainer) return;
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <div style="display: flex; align-items: center; gap: 12px;">
      <span style="font-size: 18px;">
        ${type === 'success' ? '✅' : 
          type === 'error' ? '❌' : 
          type === 'warning' ? '⚠️' : 'ℹ️'}
      </span>
      <span>${message}</span>
    </div>
  `;
  
  toastContainer.appendChild(toast);
  
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  }, duration);
}

// Form handling
document.addEventListener('click', function(e) {
  // Handle all button clicks that need loading states
  if (e.target.classList.contains('btn') && !e.target.disabled) {
    const originalText = e.target.textContent;
    
    // Don't add loading state to certain buttons
    if (e.target.id === 'generate-video-btn' || 
        originalText.includes('Cancel') ||
        originalText.includes('Upload Now') ||
        originalText.includes('Import') ||
        originalText.includes('Bulk')) {
      return;
    }
    
    e.target.classList.add('loading');
    e.target.disabled = true;
    
    setTimeout(() => {
      e.target.classList.remove('loading');
      e.target.disabled = false;
      
      // Show appropriate success message
      if (originalText.includes('Save') || originalText.includes('Update')) {
        showToast('Settings saved successfully!', 'success');
      } else if (originalText.includes('Connect') || originalText.includes('Sync')) {
        showToast('Connection successful!', 'success');
      }
    }, 1500);
  }
});

// Utility functions
function formatTimeAgo(date) {
  const now = new Date();
  const diffInMinutes = Math.floor((now - date) / (1000 * 60));
  
  if (diffInMinutes < 60) {
    return `${diffInMinutes} minutes ago`;
  } else if (diffInMinutes < 1440) {
    return `${Math.floor(diffInMinutes / 60)} hours ago`;
  } else {
    return `${Math.floor(diffInMinutes / 1440)} days ago`;
  }
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Export for global access
window.navigateTo = navigateTo;
window.startUpload = startUpload;
window.cancelUpload = cancelUpload;
window.cancelGeneration = cancelGeneration;