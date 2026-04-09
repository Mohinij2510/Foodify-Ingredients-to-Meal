export interface IndianRecipe {
  idMeal: string;
  strMeal: string;
  strDrinkAlternate: null;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strMealThumb: string;
  strTags: string | null;
  strYoutube: string | null;
  strIngredient1: string; strIngredient2: string; strIngredient3: string;
  strIngredient4: string; strIngredient5: string; strIngredient6: string;
  strIngredient7: string; strIngredient8: string; strIngredient9: string;
  strIngredient10: string; strIngredient11: string; strIngredient12: string;
  strIngredient13: string; strIngredient14: string; strIngredient15: string;
  strIngredient16: string; strIngredient17: string; strIngredient18: string;
  strIngredient19: string; strIngredient20: string;
  strMeasure1: string; strMeasure2: string; strMeasure3: string;
  strMeasure4: string; strMeasure5: string; strMeasure6: string;
  strMeasure7: string; strMeasure8: string; strMeasure9: string;
  strMeasure10: string; strMeasure11: string; strMeasure12: string;
  strMeasure13: string; strMeasure14: string; strMeasure15: string;
  strMeasure16: string; strMeasure17: string; strMeasure18: string;
  strMeasure19: string; strMeasure20: string;
  ingredientList: string[];
}

const THUMB = (name: string) =>
  `https://placehold.co/600x400/E87834/FFFFFF?text=${encodeURIComponent(name)}`;

export const INDIAN_RECIPES: IndianRecipe[] = [
  {
    idMeal: "ind-001", strMeal: "Butter Chicken", strCategory: "Main Course", strArea: "Indian",
    strMealThumb: THUMB("Butter Chicken"), strDrinkAlternate: null, strTags: "Indian,Curry,Chicken", strYoutube: null,
    strInstructions: "Marinate chicken in yogurt and spices. Cook the chicken in butter and oil until golden. Prepare a rich tomato-cream sauce with onion, garlic, ginger, garam masala, and kasuri methi. Combine and simmer until the chicken is tender and the gravy is rich. Finish with cream and butter.",
    strIngredient1: "chicken", strIngredient2: "yogurt", strIngredient3: "butter",
    strIngredient4: "tomato", strIngredient5: "onion", strIngredient6: "garlic",
    strIngredient7: "ginger", strIngredient8: "garam masala", strIngredient9: "cream",
    strIngredient10: "turmeric", strIngredient11: "chili powder", strIngredient12: "coriander",
    strIngredient13: "kasuri methi", strIngredient14: "cumin", strIngredient15: "oil",
    strIngredient16: "", strIngredient17: "", strIngredient18: "", strIngredient19: "", strIngredient20: "",
    strMeasure1: "500g", strMeasure2: "3/4 cup", strMeasure3: "3 tbsp",
    strMeasure4: "4", strMeasure5: "2 large", strMeasure6: "6 cloves",
    strMeasure7: "2 inch", strMeasure8: "2 tsp", strMeasure9: "1/2 cup",
    strMeasure10: "1 tsp", strMeasure11: "2 tsp", strMeasure12: "1 tsp",
    strMeasure13: "1 tbsp", strMeasure14: "1 tsp", strMeasure15: "2 tbsp",
    strMeasure16: "", strMeasure17: "", strMeasure18: "", strMeasure19: "", strMeasure20: "",
    ingredientList: ["chicken", "yogurt", "butter", "tomato", "onion", "garlic", "ginger", "garam masala", "cream", "turmeric", "chili powder", "coriander", "kasuri methi", "cumin", "oil"]
  },
  {
    idMeal: "ind-002", strMeal: "Chicken Biryani", strCategory: "Main Course", strArea: "Indian",
    strMealThumb: THUMB("Chicken Biryani"), strDrinkAlternate: null, strTags: "Indian,Rice,Chicken", strYoutube: null,
    strInstructions: "Marinate chicken in yogurt and biryani spices. Parboil basmati rice with whole spices. Layer marinated chicken and partially cooked rice in a pot. Seal and cook on dum (slow heat) for 25-30 minutes. Garnish with fried onions, saffron milk, and fresh coriander.",
    strIngredient1: "chicken", strIngredient2: "basmati rice", strIngredient3: "yogurt",
    strIngredient4: "onion", strIngredient5: "tomato", strIngredient6: "garlic",
    strIngredient7: "ginger", strIngredient8: "garam masala", strIngredient9: "saffron",
    strIngredient10: "turmeric", strIngredient11: "chili powder", strIngredient12: "coriander",
    strIngredient13: "mint", strIngredient14: "ghee", strIngredient15: "oil",
    strIngredient16: "cardamom", strIngredient17: "bay leaf", strIngredient18: "clove",
    strIngredient19: "cinnamon", strIngredient20: "",
    strMeasure1: "750g", strMeasure2: "3 cups", strMeasure3: "1 cup",
    strMeasure4: "3 large", strMeasure5: "2", strMeasure6: "8 cloves",
    strMeasure7: "2 inch", strMeasure8: "2 tsp", strMeasure9: "pinch",
    strMeasure10: "1 tsp", strMeasure11: "2 tsp", strMeasure12: "handful",
    strMeasure13: "handful", strMeasure14: "3 tbsp", strMeasure15: "3 tbsp",
    strMeasure16: "4", strMeasure17: "2", strMeasure18: "4",
    strMeasure19: "1 stick", strMeasure20: "",
    ingredientList: ["chicken", "basmati rice", "yogurt", "onion", "tomato", "garlic", "ginger", "garam masala", "saffron", "turmeric", "chili powder", "coriander", "mint", "ghee", "oil", "cardamom", "bay leaf", "clove", "cinnamon"]
  },
  {
    idMeal: "ind-003", strMeal: "Dal Makhani", strCategory: "Main Course", strArea: "Indian",
    strMealThumb: THUMB("Dal Makhani"), strDrinkAlternate: null, strTags: "Indian,Lentil,Vegetarian", strYoutube: null,
    strInstructions: "Soak urad dal and rajma overnight. Pressure cook until tender. In a pan, sauté onion, tomato, garlic, ginger. Add spices and the cooked dal. Simmer on low flame for 1 hour, stirring occasionally. Add butter and cream, simmer for another 30 minutes. Garnish with cream and coriander.",
    strIngredient1: "urad dal", strIngredient2: "rajma", strIngredient3: "butter",
    strIngredient4: "cream", strIngredient5: "onion", strIngredient6: "tomato",
    strIngredient7: "garlic", strIngredient8: "ginger", strIngredient9: "garam masala",
    strIngredient10: "turmeric", strIngredient11: "chili powder", strIngredient12: "cumin",
    strIngredient13: "coriander", strIngredient14: "oil", strIngredient15: "",
    strIngredient16: "", strIngredient17: "", strIngredient18: "", strIngredient19: "", strIngredient20: "",
    strMeasure1: "1 cup", strMeasure2: "1/4 cup", strMeasure3: "4 tbsp",
    strMeasure4: "1/2 cup", strMeasure5: "2", strMeasure6: "4",
    strMeasure7: "6 cloves", strMeasure8: "1 inch", strMeasure9: "1 tsp",
    strMeasure10: "1/2 tsp", strMeasure11: "1 tsp", strMeasure12: "1 tsp",
    strMeasure13: "to taste", strMeasure14: "2 tbsp", strMeasure15: "",
    strMeasure16: "", strMeasure17: "", strMeasure18: "", strMeasure19: "", strMeasure20: "",
    ingredientList: ["urad dal", "rajma", "butter", "cream", "onion", "tomato", "garlic", "ginger", "garam masala", "turmeric", "chili powder", "cumin", "coriander", "oil"]
  },
  {
    idMeal: "ind-004", strMeal: "Palak Paneer", strCategory: "Main Course", strArea: "Indian",
    strMealThumb: THUMB("Palak Paneer"), strDrinkAlternate: null, strTags: "Indian,Vegetarian,Spinach", strYoutube: null,
    strInstructions: "Blanch spinach and blend to a smooth puree. Fry paneer cubes until golden. In a pan, sauté onion, garlic, ginger, and green chili. Add tomato and spices, cook well. Add spinach puree and simmer. Add paneer, cream, and butter. Finish with garam masala.",
    strIngredient1: "spinach", strIngredient2: "paneer", strIngredient3: "onion",
    strIngredient4: "tomato", strIngredient5: "garlic", strIngredient6: "ginger",
    strIngredient7: "cream", strIngredient8: "butter", strIngredient9: "garam masala",
    strIngredient10: "turmeric", strIngredient11: "cumin", strIngredient12: "coriander",
    strIngredient13: "oil", strIngredient14: "", strIngredient15: "",
    strIngredient16: "", strIngredient17: "", strIngredient18: "", strIngredient19: "", strIngredient20: "",
    strMeasure1: "400g", strMeasure2: "250g", strMeasure3: "2",
    strMeasure4: "2", strMeasure5: "4 cloves", strMeasure6: "1 inch",
    strMeasure7: "3 tbsp", strMeasure8: "2 tbsp", strMeasure9: "1 tsp",
    strMeasure10: "1/2 tsp", strMeasure11: "1 tsp", strMeasure12: "1 tsp",
    strMeasure13: "2 tbsp", strMeasure14: "", strMeasure15: "",
    strMeasure16: "", strMeasure17: "", strMeasure18: "", strMeasure19: "", strMeasure20: "",
    ingredientList: ["spinach", "paneer", "onion", "tomato", "garlic", "ginger", "cream", "butter", "garam masala", "turmeric", "cumin", "coriander", "oil"]
  },
  {
    idMeal: "ind-005", strMeal: "Chole Bhature", strCategory: "Main Course", strArea: "Indian",
    strMealThumb: THUMB("Chole Bhature"), strDrinkAlternate: null, strTags: "Indian,Chickpea,Street Food", strYoutube: null,
    strInstructions: "Soak chickpeas overnight and pressure cook. Prepare a thick masala with onion, tomato, and spices. Mix in chickpeas and simmer. For bhature, knead a dough with flour, yogurt, and oil. Let rest, roll and deep fry until puffed. Serve hot with chole, pickled onion, and lemon.",
    strIngredient1: "chana", strIngredient2: "onion", strIngredient3: "tomato",
    strIngredient4: "garlic", strIngredient5: "ginger", strIngredient6: "garam masala",
    strIngredient7: "cumin", strIngredient8: "coriander", strIngredient9: "flour",
    strIngredient10: "yogurt", strIngredient11: "oil", strIngredient12: "turmeric",
    strIngredient13: "chili powder", strIngredient14: "amchur", strIngredient15: "",
    strIngredient16: "", strIngredient17: "", strIngredient18: "", strIngredient19: "", strIngredient20: "",
    strMeasure1: "2 cups", strMeasure2: "3", strMeasure3: "3",
    strMeasure4: "6 cloves", strMeasure5: "1 inch", strMeasure6: "2 tsp",
    strMeasure7: "1 tsp", strMeasure8: "2 tsp", strMeasure9: "2 cups",
    strMeasure10: "1/2 cup", strMeasure11: "for frying", strMeasure12: "1/2 tsp",
    strMeasure13: "1 tsp", strMeasure14: "1 tsp", strMeasure15: "",
    strMeasure16: "", strMeasure17: "", strMeasure18: "", strMeasure19: "", strMeasure20: "",
    ingredientList: ["chana", "onion", "tomato", "garlic", "ginger", "garam masala", "cumin", "coriander", "flour", "yogurt", "oil", "turmeric", "chili powder", "amchur"]
  },
  {
    idMeal: "ind-006", strMeal: "Aloo Gobi", strCategory: "Main Course", strArea: "Indian",
    strMealThumb: THUMB("Aloo Gobi"), strDrinkAlternate: null, strTags: "Indian,Vegetarian,Potato", strYoutube: null,
    strInstructions: "Heat oil and add cumin seeds. Add potato and cauliflower, stir fry. Add ginger, garlic, tomato, and spices. Cover and cook on low heat until vegetables are tender. Garnish with fresh coriander and serve with roti.",
    strIngredient1: "potato", strIngredient2: "cauliflower", strIngredient3: "onion",
    strIngredient4: "tomato", strIngredient5: "garlic", strIngredient6: "ginger",
    strIngredient7: "cumin", strIngredient8: "turmeric", strIngredient9: "coriander",
    strIngredient10: "chili powder", strIngredient11: "garam masala", strIngredient12: "oil",
    strIngredient13: "", strIngredient14: "", strIngredient15: "",
    strIngredient16: "", strIngredient17: "", strIngredient18: "", strIngredient19: "", strIngredient20: "",
    strMeasure1: "3", strMeasure2: "1 small", strMeasure3: "1",
    strMeasure4: "2", strMeasure5: "4 cloves", strMeasure6: "1 inch",
    strMeasure7: "1 tsp", strMeasure8: "1/2 tsp", strMeasure9: "1 tsp",
    strMeasure10: "1 tsp", strMeasure11: "1/2 tsp", strMeasure12: "3 tbsp",
    strMeasure13: "", strMeasure14: "", strMeasure15: "",
    strMeasure16: "", strMeasure17: "", strMeasure18: "", strMeasure19: "", strMeasure20: "",
    ingredientList: ["potato", "cauliflower", "onion", "tomato", "garlic", "ginger", "cumin", "turmeric", "coriander", "chili powder", "garam masala", "oil"]
  },
  {
    idMeal: "ind-007", strMeal: "Samosa", strCategory: "Starter", strArea: "Indian",
    strMealThumb: THUMB("Samosa"), strDrinkAlternate: null, strTags: "Indian,Snack,Street Food", strYoutube: null,
    strInstructions: "Make a stiff dough with flour, ajwain and oil. For filling, boil and mash potatoes with peas and spices. Shape dough into cones, fill with potato mix, seal and deep fry until golden and crispy. Serve hot with mint chutney and tamarind chutney.",
    strIngredient1: "flour", strIngredient2: "potato", strIngredient3: "pea",
    strIngredient4: "onion", strIngredient5: "ginger", strIngredient6: "cumin",
    strIngredient7: "coriander", strIngredient8: "garam masala", strIngredient9: "chili powder",
    strIngredient10: "oil", strIngredient11: "amchur", strIngredient12: "",
    strIngredient13: "", strIngredient14: "", strIngredient15: "",
    strIngredient16: "", strIngredient17: "", strIngredient18: "", strIngredient19: "", strIngredient20: "",
    strMeasure1: "2 cups", strMeasure2: "3 large", strMeasure3: "1/2 cup",
    strMeasure4: "1", strMeasure5: "1 inch", strMeasure6: "1 tsp",
    strMeasure7: "1 tsp", strMeasure8: "1/2 tsp", strMeasure9: "1 tsp",
    strMeasure10: "for frying", strMeasure11: "1 tsp", strMeasure12: "",
    strMeasure13: "", strMeasure14: "", strMeasure15: "",
    strMeasure16: "", strMeasure17: "", strMeasure18: "", strMeasure19: "", strMeasure20: "",
    ingredientList: ["flour", "potato", "pea", "onion", "ginger", "cumin", "coriander", "garam masala", "chili powder", "oil", "amchur"]
  },
  {
    idMeal: "ind-008", strMeal: "Rogan Josh", strCategory: "Main Course", strArea: "Indian",
    strMealThumb: THUMB("Rogan Josh"), strDrinkAlternate: null, strTags: "Indian,Lamb,Curry", strYoutube: null,
    strInstructions: "Brown lamb in ghee with whole spices. Add onion paste, yogurt, and Kashmiri chili for that vibrant red colour. Cook on low heat until oil separates. Add water and simmer until lamb is tender. Finish with garam masala and serve with naan.",
    strIngredient1: "lamb", strIngredient2: "yogurt", strIngredient3: "onion",
    strIngredient4: "ghee", strIngredient5: "garlic", strIngredient6: "ginger",
    strIngredient7: "cardamom", strIngredient8: "cinnamon", strIngredient9: "clove",
    strIngredient10: "bay leaf", strIngredient11: "chili powder", strIngredient12: "garam masala",
    strIngredient13: "turmeric", strIngredient14: "coriander", strIngredient15: "",
    strIngredient16: "", strIngredient17: "", strIngredient18: "", strIngredient19: "", strIngredient20: "",
    strMeasure1: "750g", strMeasure2: "1 cup", strMeasure3: "3",
    strMeasure4: "4 tbsp", strMeasure5: "6 cloves", strMeasure6: "2 inch",
    strMeasure7: "6", strMeasure8: "2 sticks", strMeasure9: "6",
    strMeasure10: "3", strMeasure11: "3 tsp", strMeasure12: "1 tsp",
    strMeasure13: "1/2 tsp", strMeasure14: "1 tsp", strMeasure15: "",
    strMeasure16: "", strMeasure17: "", strMeasure18: "", strMeasure19: "", strMeasure20: "",
    ingredientList: ["lamb", "yogurt", "onion", "ghee", "garlic", "ginger", "cardamom", "cinnamon", "clove", "bay leaf", "chili powder", "garam masala", "turmeric", "coriander"]
  },
  {
    idMeal: "ind-009", strMeal: "Masoor Dal", strCategory: "Main Course", strArea: "Indian",
    strMealThumb: THUMB("Masoor Dal"), strDrinkAlternate: null, strTags: "Indian,Lentil,Vegan", strYoutube: null,
    strInstructions: "Rinse masoor dal and cook until soft. Prepare a tarka: heat oil, add cumin seeds, onion, tomato, garlic, ginger, and spices. Pour tarka over cooked dal. Simmer together for 5 minutes. Garnish with coriander and lemon juice.",
    strIngredient1: "masoor dal", strIngredient2: "onion", strIngredient3: "tomato",
    strIngredient4: "garlic", strIngredient5: "ginger", strIngredient6: "cumin",
    strIngredient7: "turmeric", strIngredient8: "chili powder", strIngredient9: "coriander",
    strIngredient10: "oil", strIngredient11: "lemon", strIngredient12: "",
    strIngredient13: "", strIngredient14: "", strIngredient15: "",
    strIngredient16: "", strIngredient17: "", strIngredient18: "", strIngredient19: "", strIngredient20: "",
    strMeasure1: "1 cup", strMeasure2: "1 large", strMeasure3: "2",
    strMeasure4: "4 cloves", strMeasure5: "1 inch", strMeasure6: "1 tsp",
    strMeasure7: "1/2 tsp", strMeasure8: "1 tsp", strMeasure9: "to garnish",
    strMeasure10: "3 tbsp", strMeasure11: "1", strMeasure12: "",
    strMeasure13: "", strMeasure14: "", strMeasure15: "",
    strMeasure16: "", strMeasure17: "", strMeasure18: "", strMeasure19: "", strMeasure20: "",
    ingredientList: ["masoor dal", "onion", "tomato", "garlic", "ginger", "cumin", "turmeric", "chili powder", "coriander", "oil", "lemon"]
  },
  {
    idMeal: "ind-010", strMeal: "Paneer Tikka", strCategory: "Starter", strArea: "Indian",
    strMealThumb: THUMB("Paneer Tikka"), strDrinkAlternate: null, strTags: "Indian,Vegetarian,BBQ", strYoutube: null,
    strInstructions: "Marinate paneer cubes with yogurt, ginger-garlic paste, and spices. Thread onto skewers with bell pepper and onion. Grill or bake at high heat until charred. Squeeze lemon juice and serve with mint chutney and onion rings.",
    strIngredient1: "paneer", strIngredient2: "yogurt", strIngredient3: "bell pepper",
    strIngredient4: "onion", strIngredient5: "garlic", strIngredient6: "ginger",
    strIngredient7: "garam masala", strIngredient8: "turmeric", strIngredient9: "chili powder",
    strIngredient10: "cumin", strIngredient11: "oil", strIngredient12: "lemon",
    strIngredient13: "", strIngredient14: "", strIngredient15: "",
    strIngredient16: "", strIngredient17: "", strIngredient18: "", strIngredient19: "", strIngredient20: "",
    strMeasure1: "300g", strMeasure2: "1/2 cup", strMeasure3: "1",
    strMeasure4: "1", strMeasure5: "4 cloves", strMeasure6: "1 inch",
    strMeasure7: "1 tsp", strMeasure8: "1/2 tsp", strMeasure9: "2 tsp",
    strMeasure10: "1 tsp", strMeasure11: "2 tbsp", strMeasure12: "1",
    strMeasure13: "", strMeasure14: "", strMeasure15: "",
    strMeasure16: "", strMeasure17: "", strMeasure18: "", strMeasure19: "", strMeasure20: "",
    ingredientList: ["paneer", "yogurt", "bell pepper", "onion", "garlic", "ginger", "garam masala", "turmeric", "chili powder", "cumin", "oil", "lemon"]
  },
  {
    idMeal: "ind-011", strMeal: "Rajma Chawal", strCategory: "Main Course", strArea: "Indian",
    strMealThumb: THUMB("Rajma Chawal"), strDrinkAlternate: null, strTags: "Indian,Kidney Beans,Rice", strYoutube: null,
    strInstructions: "Soak rajma overnight and pressure cook. Prepare a thick curry base with onion, tomato, garlic, ginger. Add rajma, spices, and simmer until the gravy thickens. Serve over steamed basmati rice, garnished with onion rings and coriander.",
    strIngredient1: "rajma", strIngredient2: "basmati rice", strIngredient3: "onion",
    strIngredient4: "tomato", strIngredient5: "garlic", strIngredient6: "ginger",
    strIngredient7: "garam masala", strIngredient8: "cumin", strIngredient9: "turmeric",
    strIngredient10: "chili powder", strIngredient11: "coriander", strIngredient12: "oil",
    strIngredient13: "", strIngredient14: "", strIngredient15: "",
    strIngredient16: "", strIngredient17: "", strIngredient18: "", strIngredient19: "", strIngredient20: "",
    strMeasure1: "1.5 cups", strMeasure2: "2 cups", strMeasure3: "2 large",
    strMeasure4: "3", strMeasure5: "6 cloves", strMeasure6: "1 inch",
    strMeasure7: "1 tsp", strMeasure8: "1 tsp", strMeasure9: "1/2 tsp",
    strMeasure10: "1.5 tsp", strMeasure11: "to garnish", strMeasure12: "3 tbsp",
    strMeasure13: "", strMeasure14: "", strMeasure15: "",
    strMeasure16: "", strMeasure17: "", strMeasure18: "", strMeasure19: "", strMeasure20: "",
    ingredientList: ["rajma", "basmati rice", "onion", "tomato", "garlic", "ginger", "garam masala", "cumin", "turmeric", "chili powder", "coriander", "oil"]
  },
  {
    idMeal: "ind-012", strMeal: "Pav Bhaji", strCategory: "Main Course", strArea: "Indian",
    strMealThumb: THUMB("Pav Bhaji"), strDrinkAlternate: null, strTags: "Indian,Street Food,Vegetarian", strYoutube: null,
    strInstructions: "Boil and mash potato, cauliflower, and peas. Cook with onion, tomato, capsicum, garlic, and pav bhaji masala. Mash everything together into a thick bhaji. Toast pav with butter. Serve bhaji garnished with onion, lemon, and coriander with buttered pav.",
    strIngredient1: "potato", strIngredient2: "cauliflower", strIngredient3: "pea",
    strIngredient4: "onion", strIngredient5: "tomato", strIngredient6: "bell pepper",
    strIngredient7: "garlic", strIngredient8: "butter", strIngredient9: "garam masala",
    strIngredient10: "turmeric", strIngredient11: "chili powder", strIngredient12: "coriander",
    strIngredient13: "lemon", strIngredient14: "", strIngredient15: "",
    strIngredient16: "", strIngredient17: "", strIngredient18: "", strIngredient19: "", strIngredient20: "",
    strMeasure1: "4", strMeasure2: "1/2", strMeasure3: "1/2 cup",
    strMeasure4: "3", strMeasure5: "4", strMeasure6: "1",
    strMeasure7: "8 cloves", strMeasure8: "4 tbsp", strMeasure9: "2 tsp",
    strMeasure10: "1/2 tsp", strMeasure11: "1 tsp", strMeasure12: "to garnish",
    strMeasure13: "1", strMeasure14: "", strMeasure15: "",
    strMeasure16: "", strMeasure17: "", strMeasure18: "", strMeasure19: "", strMeasure20: "",
    ingredientList: ["potato", "cauliflower", "pea", "onion", "tomato", "bell pepper", "garlic", "butter", "garam masala", "turmeric", "chili powder", "coriander", "lemon"]
  },
  {
    idMeal: "ind-013", strMeal: "Matar Paneer", strCategory: "Main Course", strArea: "Indian",
    strMealThumb: THUMB("Matar Paneer"), strDrinkAlternate: null, strTags: "Indian,Vegetarian,Paneer", strYoutube: null,
    strInstructions: "Fry paneer until golden. Make a smooth puree of onion, tomato, cashew, and spices. Cook the puree in oil until oil separates. Add peas and paneer, simmer for 10 minutes. Add cream and garam masala. Garnish with coriander.",
    strIngredient1: "paneer", strIngredient2: "pea", strIngredient3: "onion",
    strIngredient4: "tomato", strIngredient5: "garlic", strIngredient6: "ginger",
    strIngredient7: "cream", strIngredient8: "garam masala", strIngredient9: "turmeric",
    strIngredient10: "cumin", strIngredient11: "chili powder", strIngredient12: "coriander",
    strIngredient13: "oil", strIngredient14: "", strIngredient15: "",
    strIngredient16: "", strIngredient17: "", strIngredient18: "", strIngredient19: "", strIngredient20: "",
    strMeasure1: "250g", strMeasure2: "1 cup", strMeasure3: "2",
    strMeasure4: "3", strMeasure5: "4 cloves", strMeasure6: "1 inch",
    strMeasure7: "3 tbsp", strMeasure8: "1 tsp", strMeasure9: "1/2 tsp",
    strMeasure10: "1 tsp", strMeasure11: "1 tsp", strMeasure12: "to taste",
    strMeasure13: "3 tbsp", strMeasure14: "", strMeasure15: "",
    strMeasure16: "", strMeasure17: "", strMeasure18: "", strMeasure19: "", strMeasure20: "",
    ingredientList: ["paneer", "pea", "onion", "tomato", "garlic", "ginger", "cream", "garam masala", "turmeric", "cumin", "chili powder", "coriander", "oil"]
  },
  {
    idMeal: "ind-014", strMeal: "Tandoori Chicken", strCategory: "Starter", strArea: "Indian",
    strMealThumb: THUMB("Tandoori Chicken"), strDrinkAlternate: null, strTags: "Indian,Chicken,Grilled", strYoutube: null,
    strInstructions: "Make deep cuts in chicken. Marinate in lemon juice, yogurt, garlic, ginger, tandoori masala, and food colour for at least 6 hours. Grill or bake at high heat until charred on edges. Baste with butter midway. Serve with mint chutney, sliced onion, and lemon wedges.",
    strIngredient1: "chicken", strIngredient2: "yogurt", strIngredient3: "garlic",
    strIngredient4: "ginger", strIngredient5: "lemon", strIngredient6: "garam masala",
    strIngredient7: "cumin", strIngredient8: "turmeric", strIngredient9: "chili powder",
    strIngredient10: "coriander", strIngredient11: "oil", strIngredient12: "butter",
    strIngredient13: "", strIngredient14: "", strIngredient15: "",
    strIngredient16: "", strIngredient17: "", strIngredient18: "", strIngredient19: "", strIngredient20: "",
    strMeasure1: "1kg", strMeasure2: "1 cup", strMeasure3: "8 cloves",
    strMeasure4: "2 inch", strMeasure5: "2 tbsp", strMeasure6: "2 tsp",
    strMeasure7: "1 tsp", strMeasure8: "1 tsp", strMeasure9: "2 tsp",
    strMeasure10: "1 tsp", strMeasure11: "2 tbsp", strMeasure12: "to baste",
    strMeasure13: "", strMeasure14: "", strMeasure15: "",
    strMeasure16: "", strMeasure17: "", strMeasure18: "", strMeasure19: "", strMeasure20: "",
    ingredientList: ["chicken", "yogurt", "garlic", "ginger", "lemon", "garam masala", "cumin", "turmeric", "chili powder", "coriander", "oil", "butter"]
  },
  {
    idMeal: "ind-015", strMeal: "Kheer", strCategory: "Dessert", strArea: "Indian",
    strMealThumb: THUMB("Kheer"), strDrinkAlternate: null, strTags: "Indian,Dessert,Sweet", strYoutube: null,
    strInstructions: "Rinse rice and soak for 30 minutes. Heat milk in a heavy-bottomed pan, add rice and cook on low flame stirring frequently. Add sugar when rice is cooked. Add saffron soaked in milk, cardamom powder, and rose water. Garnish with almonds, pistachios, and raisins.",
    strIngredient1: "rice", strIngredient2: "milk", strIngredient3: "sugar",
    strIngredient4: "cardamom", strIngredient5: "saffron", strIngredient6: "almond",
    strIngredient7: "pistachio", strIngredient8: "raisin", strIngredient9: "",
    strIngredient10: "", strIngredient11: "", strIngredient12: "",
    strIngredient13: "", strIngredient14: "", strIngredient15: "",
    strIngredient16: "", strIngredient17: "", strIngredient18: "", strIngredient19: "", strIngredient20: "",
    strMeasure1: "1/2 cup", strMeasure2: "1.5 litres", strMeasure3: "3/4 cup",
    strMeasure4: "1/2 tsp", strMeasure5: "pinch", strMeasure6: "handful",
    strMeasure7: "handful", strMeasure8: "handful", strMeasure9: "",
    strMeasure10: "", strMeasure11: "", strMeasure12: "",
    strMeasure13: "", strMeasure14: "", strMeasure15: "",
    strMeasure16: "", strMeasure17: "", strMeasure18: "", strMeasure19: "", strMeasure20: "",
    ingredientList: ["rice", "milk", "sugar", "cardamom", "saffron", "almond", "pistachio", "raisin"]
  },
  {
    idMeal: "ind-016", strMeal: "Gajar Ka Halwa", strCategory: "Dessert", strArea: "Indian",
    strMealThumb: THUMB("Gajar Ka Halwa"), strDrinkAlternate: null, strTags: "Indian,Dessert,Carrot", strYoutube: null,
    strInstructions: "Grate carrots and cook in milk until milk is absorbed. Add ghee, sugar, and condensed milk. Stir until mixture leaves sides of pan. Add cardamom, nuts, and raisins. Serve warm garnished with silver leaf and nuts.",
    strIngredient1: "carrot", strIngredient2: "milk", strIngredient3: "sugar",
    strIngredient4: "ghee", strIngredient5: "condensed milk", strIngredient6: "cardamom",
    strIngredient7: "almond", strIngredient8: "pistachio", strIngredient9: "raisin",
    strIngredient10: "", strIngredient11: "", strIngredient12: "",
    strIngredient13: "", strIngredient14: "", strIngredient15: "",
    strIngredient16: "", strIngredient17: "", strIngredient18: "", strIngredient19: "", strIngredient20: "",
    strMeasure1: "1kg", strMeasure2: "1 litre", strMeasure3: "1/2 cup",
    strMeasure4: "4 tbsp", strMeasure5: "1/2 cup", strMeasure6: "1/2 tsp",
    strMeasure7: "handful", strMeasure8: "handful", strMeasure9: "handful",
    strMeasure10: "", strMeasure11: "", strMeasure12: "",
    strMeasure13: "", strMeasure14: "", strMeasure15: "",
    strMeasure16: "", strMeasure17: "", strMeasure18: "", strMeasure19: "", strMeasure20: "",
    ingredientList: ["carrot", "milk", "sugar", "ghee", "condensed milk", "cardamom", "almond", "pistachio", "raisin"]
  },
  {
    idMeal: "ind-017", strMeal: "Malai Kofta", strCategory: "Main Course", strArea: "Indian",
    strMealThumb: THUMB("Malai Kofta"), strDrinkAlternate: null, strTags: "Indian,Vegetarian,Paneer", strYoutube: null,
    strInstructions: "Mash paneer and potato together, mix with spices. Shape into balls, stuff with raisins and nuts. Deep fry koftas until golden. Prepare a rich cream-tomato gravy with cashew paste, butter, cream, and spices. Add koftas to gravy just before serving.",
    strIngredient1: "paneer", strIngredient2: "potato", strIngredient3: "cream",
    strIngredient4: "tomato", strIngredient5: "onion", strIngredient6: "garlic",
    strIngredient7: "ginger", strIngredient8: "butter", strIngredient9: "garam masala",
    strIngredient10: "turmeric", strIngredient11: "chili powder", strIngredient12: "cardamom",
    strIngredient13: "raisin", strIngredient14: "oil", strIngredient15: "",
    strIngredient16: "", strIngredient17: "", strIngredient18: "", strIngredient19: "", strIngredient20: "",
    strMeasure1: "200g", strMeasure2: "2", strMeasure3: "1/2 cup",
    strMeasure4: "4", strMeasure5: "2", strMeasure6: "5 cloves",
    strMeasure7: "1 inch", strMeasure8: "2 tbsp", strMeasure9: "1 tsp",
    strMeasure10: "1/2 tsp", strMeasure11: "1 tsp", strMeasure12: "2",
    strMeasure13: "2 tbsp", strMeasure14: "for frying", strMeasure15: "",
    strMeasure16: "", strMeasure17: "", strMeasure18: "", strMeasure19: "", strMeasure20: "",
    ingredientList: ["paneer", "potato", "cream", "tomato", "onion", "garlic", "ginger", "butter", "garam masala", "turmeric", "chili powder", "cardamom", "raisin", "oil"]
  },
  {
    idMeal: "ind-018", strMeal: "Baingan Bharta", strCategory: "Main Course", strArea: "Indian",
    strMealThumb: THUMB("Baingan Bharta"), strDrinkAlternate: null, strTags: "Indian,Vegetarian,Eggplant", strYoutube: null,
    strInstructions: "Roast eggplant directly on flame until charred and soft. Peel and mash. Sauté onion, tomato, garlic, ginger in oil. Add mashed eggplant and spices. Cook for 10 minutes. Garnish with coriander and serve with roti.",
    strIngredient1: "eggplant", strIngredient2: "onion", strIngredient3: "tomato",
    strIngredient4: "garlic", strIngredient5: "ginger", strIngredient6: "cumin",
    strIngredient7: "turmeric", strIngredient8: "chili powder", strIngredient9: "coriander",
    strIngredient10: "garam masala", strIngredient11: "oil", strIngredient12: "",
    strIngredient13: "", strIngredient14: "", strIngredient15: "",
    strIngredient16: "", strIngredient17: "", strIngredient18: "", strIngredient19: "", strIngredient20: "",
    strMeasure1: "2 large", strMeasure2: "2", strMeasure3: "2",
    strMeasure4: "4 cloves", strMeasure5: "1 inch", strMeasure6: "1 tsp",
    strMeasure7: "1/2 tsp", strMeasure8: "1 tsp", strMeasure9: "to garnish",
    strMeasure10: "1/2 tsp", strMeasure11: "3 tbsp", strMeasure12: "",
    strMeasure13: "", strMeasure14: "", strMeasure15: "",
    strMeasure16: "", strMeasure17: "", strMeasure18: "", strMeasure19: "", strMeasure20: "",
    ingredientList: ["eggplant", "onion", "tomato", "garlic", "ginger", "cumin", "turmeric", "chili powder", "coriander", "garam masala", "oil"]
  },
  {
    idMeal: "ind-019", strMeal: "Shahi Paneer", strCategory: "Main Course", strArea: "Indian",
    strMealThumb: THUMB("Shahi Paneer"), strDrinkAlternate: null, strTags: "Indian,Vegetarian,Rich", strYoutube: null,
    strInstructions: "Blend onion, cashew, tomato and spices into a smooth paste. Cook paste in ghee until fragrant. Add paneer, cream, milk, and saffron. Simmer on low heat until gravy thickens. Finish with rose water and cardamom. A royal, fragrant curry.",
    strIngredient1: "paneer", strIngredient2: "onion", strIngredient3: "tomato",
    strIngredient4: "cream", strIngredient5: "milk", strIngredient6: "ghee",
    strIngredient7: "cardamom", strIngredient8: "saffron", strIngredient9: "garam masala",
    strIngredient10: "turmeric", strIngredient11: "chili powder", strIngredient12: "coriander",
    strIngredient13: "", strIngredient14: "", strIngredient15: "",
    strIngredient16: "", strIngredient17: "", strIngredient18: "", strIngredient19: "", strIngredient20: "",
    strMeasure1: "300g", strMeasure2: "3", strMeasure3: "2",
    strMeasure4: "1/2 cup", strMeasure5: "1/4 cup", strMeasure6: "3 tbsp",
    strMeasure7: "4", strMeasure8: "pinch", strMeasure9: "1/2 tsp",
    strMeasure10: "1/4 tsp", strMeasure11: "1/2 tsp", strMeasure12: "to taste",
    strMeasure13: "", strMeasure14: "", strMeasure15: "",
    strMeasure16: "", strMeasure17: "", strMeasure18: "", strMeasure19: "", strMeasure20: "",
    ingredientList: ["paneer", "onion", "tomato", "cream", "milk", "ghee", "cardamom", "saffron", "garam masala", "turmeric", "chili powder", "coriander"]
  },
  {
    idMeal: "ind-020", strMeal: "Chicken Korma", strCategory: "Main Course", strArea: "Indian",
    strMealThumb: THUMB("Chicken Korma"), strDrinkAlternate: null, strTags: "Indian,Chicken,Mild", strYoutube: null,
    strInstructions: "Brown chicken in ghee. Prepare a paste of onion, garlic, ginger, and whole spices. Cook the paste, add yogurt and nut paste (cashew/almond). Add chicken and simmer until tender. Finish with cream, saffron and rose water. A mild, aromatic curry.",
    strIngredient1: "chicken", strIngredient2: "yogurt", strIngredient3: "onion",
    strIngredient4: "garlic", strIngredient5: "ginger", strIngredient6: "ghee",
    strIngredient7: "cream", strIngredient8: "cardamom", strIngredient9: "cinnamon",
    strIngredient10: "clove", strIngredient11: "saffron", strIngredient12: "garam masala",
    strIngredient13: "turmeric", strIngredient14: "coriander", strIngredient15: "",
    strIngredient16: "", strIngredient17: "", strIngredient18: "", strIngredient19: "", strIngredient20: "",
    strMeasure1: "750g", strMeasure2: "1/2 cup", strMeasure3: "3",
    strMeasure4: "6 cloves", strMeasure5: "2 inch", strMeasure6: "4 tbsp",
    strMeasure7: "1/2 cup", strMeasure8: "6", strMeasure9: "1 stick",
    strMeasure10: "4", strMeasure11: "pinch", strMeasure12: "1/2 tsp",
    strMeasure13: "1/4 tsp", strMeasure14: "to taste", strMeasure15: "",
    strMeasure16: "", strMeasure17: "", strMeasure18: "", strMeasure19: "", strMeasure20: "",
    ingredientList: ["chicken", "yogurt", "onion", "garlic", "ginger", "ghee", "cream", "cardamom", "cinnamon", "clove", "saffron", "garam masala", "turmeric", "coriander"]
  },
  {
    idMeal: "ind-021", strMeal: "Idli Sambar", strCategory: "Breakfast", strArea: "Indian",
    strMealThumb: THUMB("Idli Sambar"), strDrinkAlternate: null, strTags: "Indian,South Indian,Breakfast", strYoutube: null,
    strInstructions: "Soak urad dal and idli rice overnight. Grind into a smooth batter. Ferment for 8-10 hours. Steam in idli moulds for 10 minutes. For sambar, cook toor dal, add tamarind, vegetables, and sambar powder. Prepare a tarka with mustard seeds and curry leaves. Serve idli with sambar and chutneys.",
    strIngredient1: "urad dal", strIngredient2: "idli rice", strIngredient3: "toor dal",
    strIngredient4: "tamarind", strIngredient5: "tomato", strIngredient6: "onion",
    strIngredient7: "eggplant", strIngredient8: "mustard seeds", strIngredient9: "curry leaves",
    strIngredient10: "turmeric", strIngredient11: "coriander", strIngredient12: "oil",
    strIngredient13: "", strIngredient14: "", strIngredient15: "",
    strIngredient16: "", strIngredient17: "", strIngredient18: "", strIngredient19: "", strIngredient20: "",
    strMeasure1: "1 cup", strMeasure2: "3 cups", strMeasure3: "1/2 cup",
    strMeasure4: "lemon-sized ball", strMeasure5: "2", strMeasure6: "1",
    strMeasure7: "1", strMeasure8: "1 tsp", strMeasure9: "sprig",
    strMeasure10: "1/2 tsp", strMeasure11: "to garnish", strMeasure12: "2 tbsp",
    strMeasure13: "", strMeasure14: "", strMeasure15: "",
    strMeasure16: "", strMeasure17: "", strMeasure18: "", strMeasure19: "", strMeasure20: "",
    ingredientList: ["urad dal", "idli rice", "toor dal", "tamarind", "tomato", "onion", "eggplant", "mustard seeds", "curry leaves", "turmeric", "coriander", "oil"]
  },
  {
    idMeal: "ind-022", strMeal: "Mutton Biryani", strCategory: "Main Course", strArea: "Indian",
    strMealThumb: THUMB("Mutton Biryani"), strDrinkAlternate: null, strTags: "Indian,Rice,Mutton", strYoutube: null,
    strInstructions: "Marinate mutton in yogurt and spices for 2 hours. Brown the mutton with fried onions. Parboil basmati rice. Layer mutton and rice in a heavy pot with fried onions, saffron milk, and mint. Seal the pot and cook on dum (sealed slow heat) for 45 minutes. Serve with raita.",
    strIngredient1: "lamb", strIngredient2: "basmati rice", strIngredient3: "yogurt",
    strIngredient4: "onion", strIngredient5: "tomato", strIngredient6: "garlic",
    strIngredient7: "ginger", strIngredient8: "ghee", strIngredient9: "garam masala",
    strIngredient10: "saffron", strIngredient11: "mint", strIngredient12: "coriander",
    strIngredient13: "cardamom", strIngredient14: "bay leaf", strIngredient15: "cinnamon",
    strIngredient16: "clove", strIngredient17: "turmeric", strIngredient18: "chili powder",
    strIngredient19: "", strIngredient20: "",
    strMeasure1: "1kg", strMeasure2: "3 cups", strMeasure3: "1 cup",
    strMeasure4: "4 large", strMeasure5: "2", strMeasure6: "8 cloves",
    strMeasure7: "3 inch", strMeasure8: "4 tbsp", strMeasure9: "2 tsp",
    strMeasure10: "pinch", strMeasure11: "handful", strMeasure12: "handful",
    strMeasure13: "6", strMeasure14: "3", strMeasure15: "2 sticks",
    strMeasure16: "6", strMeasure17: "1 tsp", strMeasure18: "2 tsp",
    strMeasure19: "", strMeasure20: "",
    ingredientList: ["lamb", "basmati rice", "yogurt", "onion", "tomato", "garlic", "ginger", "ghee", "garam masala", "saffron", "mint", "coriander", "cardamom", "bay leaf", "cinnamon", "clove", "turmeric", "chili powder"]
  },
  {
    idMeal: "ind-023", strMeal: "Vegetable Pulao", strCategory: "Main Course", strArea: "Indian",
    strMealThumb: THUMB("Vegetable Pulao"), strDrinkAlternate: null, strTags: "Indian,Vegetarian,Rice", strYoutube: null,
    strInstructions: "Rinse basmati rice and soak for 30 minutes. In a pot, heat ghee and fry whole spices. Add onion and cook until golden. Add vegetables, ginger-garlic paste, and spices. Add drained rice, water, and mint. Cook on low heat until rice is fluffy. Garnish with fried onions and coriander.",
    strIngredient1: "basmati rice", strIngredient2: "onion", strIngredient3: "carrot",
    strIngredient4: "pea", strIngredient5: "bean", strIngredient6: "ghee",
    strIngredient7: "garlic", strIngredient8: "ginger", strIngredient9: "cardamom",
    strIngredient10: "bay leaf", strIngredient11: "cumin", strIngredient12: "mint",
    strIngredient13: "coriander", strIngredient14: "", strIngredient15: "",
    strIngredient16: "", strIngredient17: "", strIngredient18: "", strIngredient19: "", strIngredient20: "",
    strMeasure1: "2 cups", strMeasure2: "2", strMeasure3: "1",
    strMeasure4: "1/2 cup", strMeasure5: "1/2 cup", strMeasure6: "3 tbsp",
    strMeasure7: "4 cloves", strMeasure8: "1 inch", strMeasure9: "4",
    strMeasure10: "2", strMeasure11: "1 tsp", strMeasure12: "handful",
    strMeasure13: "to garnish", strMeasure14: "", strMeasure15: "",
    strMeasure16: "", strMeasure17: "", strMeasure18: "", strMeasure19: "", strMeasure20: "",
    ingredientList: ["basmati rice", "onion", "carrot", "pea", "bean", "ghee", "garlic", "ginger", "cardamom", "bay leaf", "cumin", "mint", "coriander"]
  },
  {
    idMeal: "ind-024", strMeal: "Dosa", strCategory: "Breakfast", strArea: "Indian",
    strMealThumb: THUMB("Dosa"), strDrinkAlternate: null, strTags: "Indian,South Indian,Breakfast,Vegan", strYoutube: null,
    strInstructions: "Soak urad dal and idli rice for 6 hours. Grind into a smooth batter and ferment overnight. For masala dosa, prepare a potato filling with mustard seeds, onion, and turmeric. Spread thin batter on hot griddle, add filling, fold. Serve with coconut chutney and sambar.",
    strIngredient1: "idli rice", strIngredient2: "urad dal", strIngredient3: "potato",
    strIngredient4: "onion", strIngredient5: "mustard seeds", strIngredient6: "turmeric",
    strIngredient7: "curry leaves", strIngredient8: "coriander", strIngredient9: "oil",
    strIngredient10: "", strIngredient11: "", strIngredient12: "",
    strIngredient13: "", strIngredient14: "", strIngredient15: "",
    strIngredient16: "", strIngredient17: "", strIngredient18: "", strIngredient19: "", strIngredient20: "",
    strMeasure1: "3 cups", strMeasure2: "1 cup", strMeasure3: "3",
    strMeasure4: "2", strMeasure5: "1 tsp", strMeasure6: "1/2 tsp",
    strMeasure7: "sprig", strMeasure8: "to garnish", strMeasure9: "for cooking",
    strMeasure10: "", strMeasure11: "", strMeasure12: "",
    strMeasure13: "", strMeasure14: "", strMeasure15: "",
    strMeasure16: "", strMeasure17: "", strMeasure18: "", strMeasure19: "", strMeasure20: "",
    ingredientList: ["idli rice", "urad dal", "potato", "onion", "mustard seeds", "turmeric", "curry leaves", "coriander", "oil"]
  },
  {
    idMeal: "ind-025", strMeal: "Dum Aloo", strCategory: "Main Course", strArea: "Indian",
    strMealThumb: THUMB("Dum Aloo"), strDrinkAlternate: null, strTags: "Indian,Vegetarian,Potato", strYoutube: null,
    strInstructions: "Deep fry small potatoes until golden. Prepare a thick gravy with onion, tomato, yogurt, and Kashmiri spices. Add fried potatoes and cook on dum (slow heat) for 20 minutes. The potatoes absorb all the rich gravy. Serve with naan or steamed rice.",
    strIngredient1: "potato", strIngredient2: "yogurt", strIngredient3: "onion",
    strIngredient4: "tomato", strIngredient5: "garlic", strIngredient6: "ginger",
    strIngredient7: "garam masala", strIngredient8: "turmeric", strIngredient9: "chili powder",
    strIngredient10: "cumin", strIngredient11: "coriander", strIngredient12: "oil",
    strIngredient13: "", strIngredient14: "", strIngredient15: "",
    strIngredient16: "", strIngredient17: "", strIngredient18: "", strIngredient19: "", strIngredient20: "",
    strMeasure1: "500g baby", strMeasure2: "1/2 cup", strMeasure3: "2",
    strMeasure4: "2", strMeasure5: "5 cloves", strMeasure6: "1 inch",
    strMeasure7: "1 tsp", strMeasure8: "1/2 tsp", strMeasure9: "2 tsp",
    strMeasure10: "1 tsp", strMeasure11: "1 tsp", strMeasure12: "for frying",
    strMeasure13: "", strMeasure14: "", strMeasure15: "",
    strMeasure16: "", strMeasure17: "", strMeasure18: "", strMeasure19: "", strMeasure20: "",
    ingredientList: ["potato", "yogurt", "onion", "tomato", "garlic", "ginger", "garam masala", "turmeric", "chili powder", "cumin", "coriander", "oil"]
  },
];

export const INDIAN_RECIPE_BY_ID = Object.fromEntries(
  INDIAN_RECIPES.map(r => [r.idMeal, r])
);

export function searchIndianByIngredients(ingredients: string[]): Array<IndianRecipe & { matchCount: number; matchedIngredients: string[] }> {
  if (!ingredients.length) return [];
  const lowerIngredients = ingredients.map(i => i.toLowerCase());

  return INDIAN_RECIPES.map(recipe => {
    const matched = lowerIngredients.filter(ing =>
      recipe.ingredientList.some(ri => ri.toLowerCase().includes(ing) || ing.includes(ri.toLowerCase()))
    );
    return { ...recipe, matchCount: matched.length, matchedIngredients: matched };
  })
  .filter(r => r.matchCount > 0)
  .sort((a, b) => b.matchCount - a.matchCount);
}

export function searchIndianByQuery(query: string): IndianRecipe[] {
  const q = query.toLowerCase();
  return INDIAN_RECIPES.filter(r =>
    r.strMeal.toLowerCase().includes(q) ||
    r.strCategory.toLowerCase().includes(q) ||
    r.ingredientList.some(i => i.toLowerCase().includes(q))
  );
}
