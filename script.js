const restaurants = [
    {
      id: 1,
      name: "Burger King",
      cuisine: "Fast Food",
      rating: 4.2,
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=60",
    },
    {
      id: 2,
      name: "Domino's Pizza",
      cuisine: "Pizza",
      rating: 4.5,
      image: "https://cdn.pixabay.com/photo/2017/12/09/08/18/pizza-3007395_960_720.jpg",
    },
    {
      id: 3,
      name: "Sushi House",
      cuisine: "Japanese",
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=800&q=60",
    },
    {
      id: 4,
      name: "mehfil",
      cuisine: "indian",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=60",
    },
    {
      id: 5,
      name: "udipi tiffins",
      cuisine: "Vegan",
      rating: 4.3,
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=60",
    },
    {
      id: 6,
      name: "Bawarchi",
      cuisine: "south indian",
      rating: 4.3,
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=60",
    },
  ];
  
  const restaurantList = document.getElementById("restaurant-list");
  
  function renderRestaurants() {
    restaurantList.innerHTML = "";
    restaurants.forEach((restaurant) => {
      const card = document.createElement("div");
      card.className = "restaurant-card";
  
      card.innerHTML = `
        <img src="${restaurant.image}" alt="${restaurant.name}" />
        <div class="restaurant-info">
          <h3>${restaurant.name}</h3>
          <p>Cuisine: ${restaurant.cuisine}</p>
          <span>⭐ ${restaurant.rating}</span>
        </div>
      `;
  
      restaurantList.appendChild(card);
    });
  }
  
  renderRestaurants();
  