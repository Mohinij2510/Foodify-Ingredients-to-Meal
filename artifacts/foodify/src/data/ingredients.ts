export interface IngredientCategory {
  id: string;
  name: string;
  emoji: string;
  description: string;
  ingredients: string[];
}

export const INGREDIENT_CATEGORIES: IngredientCategory[] = [
  {
    id: "vegetables",
    name: "Vegetables",
    emoji: "🥦",
    description: "Fresh produce and greens",
    ingredients: [
      "garlic", "onion", "tomato", "potato", "carrot", "bell pepper",
      "spinach", "broccoli", "cauliflower", "cucumber", "eggplant",
      "zucchini", "celery", "corn", "pea", "leek", "asparagus",
      "kale", "artichoke", "beet", "turnip", "pumpkin", "sweet potato",
      "butternut squash", "green bean", "scallion", "shallot",
      "cherry tomato", "red onion", "avocado", "mushroom"
    ]
  },
  {
    id: "meats",
    name: "Meats & Poultry",
    emoji: "🥩",
    description: "Meat, poultry and seafood",
    ingredients: [
      "chicken", "beef", "pork", "lamb", "turkey", "bacon", "sausage",
      "salmon", "tuna", "shrimp", "chicken breast", "ground beef",
      "steak", "chicken thigh", "ham", "duck", "veal", "prawn",
      "cod", "tilapia", "crab", "lobster", "mussels", "anchovies",
      "pancetta", "chorizo", "pepperoni", "mince"
    ]
  },
  {
    id: "grains",
    name: "Grains & Cereals",
    emoji: "🌾",
    description: "Grains, pasta and bread",
    ingredients: [
      "flour", "rice", "pasta", "bread", "oats", "quinoa", "barley",
      "cornmeal", "bread crumbs", "couscous", "rye", "semolina",
      "buckwheat", "millet", "tortilla", "naan", "pita bread",
      "spaghetti", "penne", "fettuccine", "lasagne sheets", "noodles",
      "basmati rice", "arborio rice", "polenta", "bulgur wheat",
      "atta", "besan", "jowar", "bajra", "ragi", "idli rice",
      "poha", "sabudana", "rava", "vermicelli",
      "moong dal", "chana dal", "toor dal", "masoor dal", "urad dal",
      "rajma", "chana", "black eyed peas", "moth beans"
    ]
  },
  {
    id: "dairy",
    name: "Dairy & Eggs",
    emoji: "🥛",
    description: "Dairy products and eggs",
    ingredients: [
      "egg", "butter", "milk", "cream", "cheese", "yogurt", "sour cream",
      "heavy cream", "parmesan", "mozzarella", "cheddar", "feta", "ricotta",
      "cream cheese", "cottage cheese", "goat cheese", "brie", "emmental",
      "gruyere", "mascarpone", "buttermilk", "condensed milk", "double cream",
      "whipping cream", "skimmed milk"
    ]
  },
  {
    id: "fruits",
    name: "Fruits",
    emoji: "🍓",
    description: "Fresh and dried fruits",
    ingredients: [
      "lemon", "orange", "apple", "banana", "lime", "strawberry",
      "blueberry", "mango", "pineapple", "raspberry", "cherry", "peach",
      "pear", "grape", "watermelon", "coconut", "cranberry", "kiwi",
      "pomegranate", "fig", "date", "apricot", "plum", "passion fruit",
      "lychee", "papaya", "jackfruit", "tamarind", "dried apricot"
    ]
  },
  {
    id: "baking",
    name: "Baking",
    emoji: "🍪",
    description: "Baking essentials",
    ingredients: [
      "sugar", "flour", "baking powder", "baking soda", "vanilla extract",
      "cocoa powder", "yeast", "brown sugar", "powdered sugar",
      "honey", "maple syrup", "cornstarch", "gelatin", "molasses",
      "almond flour", "cream of tartar", "caster sugar", "golden syrup",
      "icing sugar", "dark chocolate", "milk chocolate", "white chocolate",
      "cocoa butter", "coconut sugar"
    ]
  },
  {
    id: "herbs",
    name: "Herbs & Spices",
    emoji: "🌿",
    description: "Fresh herbs and spices",
    ingredients: [
      "garlic powder", "onion powder", "cumin", "paprika", "turmeric",
      "cinnamon", "oregano", "basil", "thyme", "rosemary", "bay leaf",
      "chili powder", "cayenne", "coriander", "cardamom", "ginger",
      "clove", "nutmeg", "black pepper", "white pepper", "curry powder",
      "garam masala", "star anise", "saffron", "chili flakes", "allspice",
      "tarragon", "dill", "mint", "sage", "fenugreek", "mustard seeds",
      "fennel seeds", "smoked paprika"
    ]
  },
  {
    id: "sauces",
    name: "Sauces & Spreads",
    emoji: "🫙",
    description: "Condiments and sauces",
    ingredients: [
      "soy sauce", "ketchup", "mayonnaise", "mustard", "hot sauce",
      "vinegar", "worcestershire sauce", "fish sauce", "oyster sauce",
      "tomato paste", "tahini", "pesto", "hummus", "sriracha",
      "hoisin sauce", "balsamic vinegar", "apple cider vinegar",
      "white wine vinegar", "red wine vinegar", "tabasco", "chili sauce",
      "teriyaki sauce", "coconut aminos", "miso paste", "harissa"
    ]
  },
  {
    id: "oils",
    name: "Oils & Fats",
    emoji: "🫒",
    description: "Cooking oils and fats",
    ingredients: [
      "olive oil", "vegetable oil", "coconut oil", "sesame oil",
      "canola oil", "sunflower oil", "avocado oil", "ghee",
      "lard", "peanut oil", "butter", "margarine", "flaxseed oil",
      "walnut oil", "grapeseed oil"
    ]
  },
];

export const CATEGORY_BY_ID = Object.fromEntries(
  INGREDIENT_CATEGORIES.map(c => [c.id, c])
);

export const ALL_CATEGORY_IDS = INGREDIENT_CATEGORIES.map(c => c.id);
