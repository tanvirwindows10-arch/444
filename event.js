
const product = [
  { 
    id: 1, 
    name: "Wireless Headphone", 
    price: 1500, 
    category: "Electronics", 
    img: "https://img4.dhresource.com/webp/m/0x0/f3/albu/bw/j/28/e64bf448-a44c-4f80-8a67-d0aa1c0ef431.jpg" 
  },
  { 
    id: 2, 
    name: "Smart Watch", 
    price: 2500, 
    category: "Electronics", 
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeRhH2_p80Vh5jGIhHLoq2wiePgzrp73tEloi3JCNwq0FT-169BUyCdlIa&s=10" 
  },
  { 
    id: 3, 
    name: "Running Shoes", 
    price: 1850, 
    category: "Fashion", 
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuuJt59hgCy9E3kTT77fdQp0tZ0VErN0ONfbwqbuENoz-e_ppNi9t5-GU&s=10" 
  },
  { 
    id: 4, 
    name: "Laptop Backpack", 
    price: 1400, 
    category: "Accessories", 
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8l9iKFTGKlPkneoRCq3GoAUMc151YGC5Bqm5Ri6EjOAlgp6BoxVhea2ZL&s=10" 
  },
  { 
    id: 5, 
    name: "Mechanical Keyboard", 
    price: 3200, 
    category: "Electronics", 
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkZ-I1WatA3c-Mc6y-Jnj_FspWefH93Uei7UkxeNFUrfGyRDz5oGT2zK8R&s=10" 
  },
  { 
    id: 6, 
    name: "Sunglasses", 
    price: 850, 
    category: "Fashion", 
    img: "https://sunglassic.com/cdn/shop/files/FrancisBlackRectangleSunglasses_6_713cc554-f261-4c4e-87eb-1af4985b6a92.jpg?v=1744788827&width=2000" 
  },
  { 
    id: 7, 
    name: "Coffee Mug", 
    price: 350, 
    category: "Home & Kitchen", 
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbuA-5aracN29JMYocP_Tqs687MUEO5uE9spnxbdYehMJkeGgK8nywRCg&s=10" 
  },
  { 
    id: 8, 
    name: "Gaming Mouse", 
    price: 1100, 
    category: "Electronics", 
    img: "https://img.drz.lazcdn.com/static/bd/p/2c852364fe1f85e91f55713cec65292d.jpg_720x720q80.jpg" 
  },
  { 
    id: 9, 
    name: "Cotton T-Shirt", 
    price: 550, 
    category: "Clothing", 
    img: "https://firstlook.com.bd/wp-content/uploads/2024/05/first-look-19-1.jpg" 
  },
  { 
    id: 10, 
    name: "Bluetooth Speaker", 
    price: 1600, 
    category: "Electronics", 
    img: "https://evaly.com.bd/_next/image?url=https%3A%2F%2Fuploads.evaly.com.bd%2Flistings%2F661ab7107bd4860076ba0463bdffc812.webp&w=3840&q=75" 
  },
{
     id: 11, 
    name: "laptop", 
    price: 42500, 
    category: "Electronics", 
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-EpKxjAIB4hN0Qfzw8EJ_blF5d3ibJ9LazmMeXRvyJBAphqup_kXRIa7-&s=10"

}

];






const magicla = document.getElementById('product-add')

if(magicla){
  product.forEach(function(allproduct){
    
magicla.innerHTML += `


  <!-- Product Card Box -->
  <div class="card w-80 bg-base-100 shadow-xl hover:shadow-2xl transition-shadow duration-300">
    
    <!-- Product Image -->
    <figure class="px-4 pt-4">
      <img 
        src="${allproduct.img}"
        alt="Wireless Headphone" 
        class="rounded-xl h-48 w-full object-cover" />
    </figure>

    <!-- Card Body -->
    <div class="card-body p-5">
      
      <!-- Category Badge -->
      <div>
        <span class="badge badge-secondary badge-outline text-xs font-semibold">${allproduct.category}</span>
      </div>

      <!-- Product Name -->
      <h2 class="card-title text-lg font-bold mt-1">
        ${allproduct.name}
      </h2>

      <!-- Price and Buy Button -->
      <div class="card-actions justify-between items-center mt-4 pt-3 border-t border-base-200">
        <span class="text-xl font-extrabold text-primary">${allproduct.price}</span>
        <button class="btn btn-primary btn-sm">Buy Now</button>
      </div>

    </div>
  </div>

`





  })
}






