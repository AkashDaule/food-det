const Food = require('../models/Food');

const foodData = [
  {
    name: 'Greek salad',
    image: 'food_1.png',
    price: 120,
    description: 'Fresh and healthy Greek salad with feta cheese, olives, and Mediterranean vegetables',
    category: 'Salad',
  },
  {
    name: 'Veg salad',
    image: 'food_2.png',
    price: 180,
    description: 'Crispy mixed vegetable salad with fresh greens and tangy dressing',
    category: 'Salad',
  },
  {
    name: 'Clover Salad',
    image: 'food_3.png',
    price: 160,
    description: 'Nutritious clover salad with seasonal vegetables and herbs',
    category: 'Salad',
  },
  {
    name: 'Chicken Salad',
    image: 'food_4.png',
    price: 240,
    description: 'Grilled chicken salad with fresh vegetables and creamy dressing',
    category: 'Salad',
  },
  {
    name: 'Lasagna Rolls',
    image: 'food_5.png',
    price: 140,
    description: 'Delicious lasagna rolls with cheese and marinara sauce',
    category: 'Rolls',
  },
  {
    name: 'Peri Peri Rolls',
    image: 'food_6.png',
    price: 120,
    description: 'Spicy peri peri rolls with tender chicken and fresh vegetables',
    category: 'Rolls',
  },
  {
    name: 'Chicken Rolls',
    image: 'food_7.png',
    price: 200,
    description: 'Crispy chicken rolls with herbs and spices, served hot',
    category: 'Rolls',
  },
  {
    name: 'Veg Rolls',
    image: 'food_8.png',
    price: 150,
    description: 'Fresh vegetable rolls with cabbage, carrots, and special sauce',
    category: 'Rolls',
  },
  {
    name: 'Ripple Ice Cream',
    image: 'food_9.png',
    price: 140,
    description: 'Creamy ripple ice cream with chocolate and vanilla swirls',
    category: 'Deserts',
  },
  {
    name: 'Fruit Ice Cream',
    image: 'food_10.png',
    price: 220,
    description: 'Refreshing fruit ice cream with real fruit pieces',
    category: 'Deserts',
  },
  {
    name: 'Jar Ice Cream',
    image: 'food_11.png',
    price: 100,
    description: 'Premium ice cream served in a jar with toppings',
    category: 'Deserts',
  },
  {
    name: 'Vanilla Ice Cream',
    image: 'food_12.png',
    price: 120,
    description: 'Classic vanilla ice cream, smooth and creamy',
    category: 'Deserts',
  },
  {
    name: 'Chicken Sandwich',
    image: 'food_13.png',
    price: 120,
    description: 'Grilled chicken sandwich with fresh lettuce and mayo',
    category: 'Sandwich',
  },
  {
    name: 'Vegan Sandwich',
    image: 'food_14.png',
    price: 180,
    description: 'Healthy vegan sandwich with fresh vegetables and hummus',
    category: 'Sandwich',
  },
  {
    name: 'Grilled Sandwich',
    image: 'food_15.png',
    price: 160,
    description: 'Crispy grilled sandwich with cheese and vegetables',
    category: 'Sandwich',
  },
  {
    name: 'Bread Sandwich',
    image: 'food_16.png',
    price: 240,
    description: 'Premium bread sandwich with multiple fillings',
    category: 'Sandwich',
  },
  {
    name: 'Cup Cake',
    image: 'food_17.png',
    price: 140,
    description: 'Delicious cupcake with frosting and decorations',
    category: 'Cake',
  },
  {
    name: 'Vegan Cake',
    image: 'food_18.png',
    price: 120,
    description: 'Moist vegan cake made with plant-based ingredients',
    category: 'Cake',
  },
  {
    name: 'Butterscotch Cake',
    image: 'food_19.png',
    price: 200,
    description: 'Rich butterscotch cake with creamy frosting',
    category: 'Cake',
  },
  {
    name: 'Sliced Cake',
    image: 'food_20.png',
    price: 150,
    description: 'Freshly sliced cake with layers of cream and fruits',
    category: 'Cake',
  },
  {
    name: 'Garlic Mushroom',
    image: 'food_21.png',
    price: 140,
    description: 'Sautéed garlic mushrooms with herbs and butter',
    category: 'Pure Veg',
  },
  {
    name: 'Fried Cauliflower',
    image: 'food_22.png',
    price: 220,
    description: 'Crispy fried cauliflower with spices and chutney',
    category: 'Pure Veg',
  },
  {
    name: 'Mix Veg Pulao',
    image: 'food_23.png',
    price: 100,
    description: 'Fragrant mixed vegetable pulao with basmati rice',
    category: 'Pure Veg',
  },
  {
    name: 'Rice Zucchini',
    image: 'food_24.png',
    price: 120,
    description: 'Healthy rice with zucchini and vegetables',
    category: 'Pure Veg',
  },
  {
    name: 'Cheese Pasta',
    image: 'food_25.png',
    price: 1,
    description: 'Creamy cheese pasta with herbs and parmesan',
    category: 'Pasta',
  },
  {
    name: 'Tomato Pasta',
    image: 'food_26.png',
    price: 180,
    description: 'Classic tomato pasta with basil and garlic',
    category: 'Pasta',
  },
  {
    name: 'Creamy Pasta',
    image: 'food_27.png',
    price: 160,
    description: 'Rich and creamy pasta with white sauce',
    category: 'Pasta',
  },
  {
    name: 'Chicken Pasta',
    image: 'food_28.png',
    price: 240,
    description: 'Tender chicken pasta with marinara sauce',
    category: 'Pasta',
  },
  {
    name: 'Butter Noodles',
    image: 'food_29.png',
    price: 140,
    description: 'Buttery noodles with garlic and herbs',
    category: 'Noodles',
  },
  {
    name: 'Veg Noodles',
    image: 'food_30.png',
    price: 120,
    description: 'Stir-fried vegetable noodles with soy sauce',
    category: 'Noodles',
  },
  {
    name: 'Somen Noodles',
    image: 'food_31.png',
    price: 200,
    description: 'Japanese somen noodles with light broth',
    category: 'Noodles',
  },
  {
    name: 'Cooked Noodles',
    image: 'food_32.png',
    price: 150,
    description: 'Perfectly cooked noodles with vegetables and sauce',
    category: 'Noodles',
  },
];

const seedFoods = async () => {
  try {
    // Check if foods already exist
    const existingFoods = await Food.countDocuments();
    
    if (existingFoods > 0) {
      console.log(`✅ Food data already exists (${existingFoods} items)`);
      return;
    }

    // Seed foods if database is empty
    await Food.insertMany(foodData);
    console.log(`✅ Food data seeded successfully (${foodData.length} items)`);
  } catch (error) {
    console.error('❌ Error seeding food data:', error);
    throw error;
  }
};

module.exports = { seedFoods, foodData };

