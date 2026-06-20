import Recipe from '../models/Recipe.js';
import { getDbStatus } from '../config/db.js';

// In-Memory Mock Database Fallback
let mockRecipes = [
  {
    _id: "mock-1",
    title: "Classic Spaghetti Carbonara",
    description: "A classic Italian pasta dish made with eggs, hard cheese, cured pork, and black pepper.",
    ingredients: ["200g Spaghetti", "100g Pancetta or Guanciale", "2 large Eggs", "50g Pecorino Romano cheese", "50g Parmesan cheese", "2 cloves Garlic", "Black pepper", "Salt"],
    instructions: [
      "Cook spaghetti in salted boiling water until al dente.",
      "While pasta cooks, fry diced pancetta with garlic in a pan until crispy, then discard garlic.",
      "Whisk eggs in a bowl with grated cheeses and plenty of black pepper.",
      "Drain pasta, reserving some water. Toss pasta in the pan with pancetta off the heat.",
      "Add egg and cheese mixture, stirring quickly to create a creamy sauce without scrambling. Add pasta water if too dry.",
      "Serve warm with extra cheese and black pepper."
    ],
    category: "Dinner",
    cuisine: "Italian",
    cookingTime: 25,
    difficulty: "Medium",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&q=80&w=800",
    author: "Chef Giovanni",
    createdAt: new Date("2026-06-01T12:00:00.000Z")
  },
  {
    _id: "mock-2",
    title: "Spiced Indian Butter Chicken",
    description: "Tender chicken cooked in a rich, buttery, spiced tomato sauce.",
    ingredients: ["800g Chicken thighs", "1 cup Yogurt", "2 tbsp Lemon juice", "Garam masala", "Turmeric", "Cumin", "Ginger-garlic paste", "Butter", "Tomato puree", "Heavy cream"],
    instructions: [
      "Marinate chicken in yogurt, lemon juice, ginger-garlic paste, and spices for at least 1 hour.",
      "Grill or bake chicken until cooked through and charred at the edges.",
      "For the sauce, melt butter and simmer tomato puree with spices (garam masala, chili powder).",
      "Stir in heavy cream and cooked chicken. Simmer for 10 minutes.",
      "Garnish with cilantro and serve with hot naan bread."
    ],
    category: "Dinner",
    cuisine: "Indian",
    cookingTime: 45,
    difficulty: "Hard",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=800",
    author: "Aanya Patel",
    createdAt: new Date("2026-06-05T12:00:00.000Z")
  },
  {
    _id: "mock-3",
    title: "Quick Avocado Toast",
    description: "Healthy and delicious toast topped with mashed avocado, cherry tomatoes, and chili flakes.",
    ingredients: ["2 slices Whole-wheat bread", "1 Ripe avocado", "1 tbsp Lemon juice", "Cherry tomatoes", "Red pepper flakes", "Salt and Pepper", "Olive oil"],
    instructions: [
      "Toast bread slices until golden brown.",
      "Mash avocado with lemon juice, salt, and pepper in a small bowl.",
      "Spread mashed avocado evenly over toast.",
      "Top with sliced cherry tomatoes, a pinch of red pepper flakes, and a drizzle of olive oil."
    ],
    category: "Breakfast",
    cuisine: "American",
    cookingTime: 10,
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=800",
    author: "HealthNut",
    createdAt: new Date("2026-06-10T12:00:00.000Z")
  },
  {
    _id: "mock-4",
    title: "Fresh Greek Salad",
    description: "A traditional Greek salad made with cucumber, tomatoes, red onion, olives, and feta cheese.",
    ingredients: ["3 tomatoes", "1 cucumber", "1 red onion", "1/2 cup Kalamata olives", "150g Feta cheese", "3 tbsp Olive oil", "1 tbsp Oregano", "Salt"],
    instructions: [
      "Chop tomatoes, cucumber, and red onion into bite-sized pieces.",
      "Place veggies in a large salad bowl and add olives.",
      "Drizzle with olive oil and toss together.",
      "Top with a large block of feta cheese (or cubed), sprinkle oregano, and drizzle extra olive oil."
    ],
    category: "Lunch",
    cuisine: "Greek",
    cookingTime: 15,
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=800",
    author: "Elena Karas",
    createdAt: new Date("2026-06-12T12:00:00.000Z")
  },
  {
    _id: "mock-5",
    title: "Double Chocolate Brownies",
    description: "Rich, fudgy, and chewy brownies packed with double chocolate goodness.",
    ingredients: ["200g Dark chocolate", "150g Butter", "200g Sugar", "3 Eggs", "80g All-purpose flour", "40g Cocoa powder", "100g Chocolate chips"],
    instructions: [
      "Preheat oven to 180°C (350°F) and line a baking tin.",
      "Melt dark chocolate and butter together, then let cool slightly.",
      "Whisk sugar and eggs together until pale, then fold in the chocolate butter mixture.",
      "Sift in flour and cocoa powder. Fold gently until just combined. Stir in chocolate chips.",
      "Pour into tin and bake for 20-22 minutes until edges are set but center is still slightly soft."
    ],
    category: "Dessert",
    cuisine: "American",
    cookingTime: 35,
    difficulty: "Medium",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=800",
    author: "BakeLover",
    createdAt: new Date("2026-06-14T12:00:00.000Z")
  }
];

// Helper to seed database on startup if database is connected and empty
export const seedMockData = async () => {
  if (getDbStatus()) {
    try {
      const count = await Recipe.countDocuments();
      if (count === 0) {
        // Strip the mocked _id strings before saving to MongoDB so they generate valid ObjectIds
        const mongoData = mockRecipes.map(({ _id, ...rest }) => rest);
        await Recipe.insertMany(mongoData);
        console.log('Seeded initial mock recipe data to MongoDB.');
      }
    } catch (err) {
      console.error('Failed to seed initial data:', err.message);
    }
  }
};

// GET all recipes (with Advanced Search & Filtering)
export const getRecipes = async (req, res, next) => {
  try {
    const { keyword, category, cuisine, difficulty, cookingTime, sortBy, page = 1, limit = 10 } = req.query;

    const parsedPage = parseInt(page, 10);
    const parsedLimit = parseInt(limit, 10);
    const skip = (parsedPage - 1) * parsedLimit;

    if (getDbStatus()) {
      // --- MongoDB Query Implementation ---
      let query = {};

      if (keyword) {
        query.$or = [
          { title: { $regex: keyword, $options: 'i' } },
          { description: { $regex: keyword, $options: 'i' } }
        ];
      }
      if (category) {
        query.category = { $regex: `^${category}$`, $options: 'i' };
      }
      if (cuisine) {
        query.cuisine = { $regex: `^${cuisine}$`, $options: 'i' };
      }
      if (difficulty) {
        query.difficulty = { $regex: `^${difficulty}$`, $options: 'i' };
      }
      if (cookingTime) {
        query.cookingTime = { $lte: parseInt(cookingTime, 10) };
      }

      // Sorting
      let sort = { createdAt: -1 }; // default: newest first
      if (sortBy) {
        if (sortBy === 'newest') sort = { createdAt: -1 };
        else if (sortBy === 'oldest') sort = { createdAt: 1 };
        else if (sortBy === 'cookingTime_asc') sort = { cookingTime: 1 };
        else if (sortBy === 'cookingTime_desc') sort = { cookingTime: -1 };
        else if (sortBy === 'title_asc') sort = { title: 1 };
        else if (sortBy === 'title_desc') sort = { title: -1 };
      }

      const totalRecipes = await Recipe.countDocuments(query);
      const recipes = await Recipe.find(query)
        .sort(sort)
        .skip(skip)
        .limit(parsedLimit);

      return res.status(200).json({
        success: true,
        count: recipes.length,
        pagination: {
          total: totalRecipes,
          page: parsedPage,
          limit: parsedLimit,
          pages: Math.ceil(totalRecipes / parsedLimit),
        },
        data: recipes,
      });

    } else {
      // --- Mock In-Memory Filter Implementation ---
      let filtered = [...mockRecipes];

      // Keyword search
      if (keyword) {
        const lowerKeyword = keyword.toLowerCase();
        filtered = filtered.filter(
          r => r.title.toLowerCase().includes(lowerKeyword) || 
               r.description.toLowerCase().includes(lowerKeyword)
        );
      }

      // Filters
      if (category) {
        filtered = filtered.filter(r => r.category.toLowerCase() === category.toLowerCase());
      }
      if (cuisine) {
        filtered = filtered.filter(r => r.cuisine.toLowerCase() === cuisine.toLowerCase());
      }
      if (difficulty) {
        filtered = filtered.filter(r => r.difficulty.toLowerCase() === difficulty.toLowerCase());
      }
      if (cookingTime) {
        filtered = filtered.filter(r => r.cookingTime <= parseInt(cookingTime, 10));
      }

      // Sort
      filtered.sort((a, b) => {
        if (sortBy === 'oldest') {
          return new Date(a.createdAt) - new Date(b.createdAt);
        } else if (sortBy === 'cookingTime_asc') {
          return a.cookingTime - b.cookingTime;
        } else if (sortBy === 'cookingTime_desc') {
          return b.cookingTime - a.cookingTime;
        } else if (sortBy === 'title_asc') {
          return a.title.localeCompare(b.title);
        } else if (sortBy === 'title_desc') {
          return b.title.localeCompare(a.title);
        } else {
          // Default: newest
          return new Date(b.createdAt) - new Date(a.createdAt);
        }
      });

      // Pagination
      const total = filtered.length;
      const paginatedData = filtered.slice(skip, skip + parsedLimit);

      return res.status(200).json({
        success: true,
        count: paginatedData.length,
        pagination: {
          total,
          page: parsedPage,
          limit: parsedLimit,
          pages: Math.ceil(total / parsedLimit),
        },
        data: paginatedData,
        isMock: true,
      });
    }
  } catch (err) {
    next(err);
  }
};

// GET single recipe
export const getRecipeById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (getDbStatus()) {
      const recipe = await Recipe.findById(id);
      if (!recipe) {
        return res.status(404).json({ success: false, message: 'Recipe not found' });
      }
      return res.status(200).json({ success: true, data: recipe });
    } else {
      const recipe = mockRecipes.find(r => r._id === id);
      if (!recipe) {
        return res.status(404).json({ success: false, message: 'Recipe not found' });
      }
      return res.status(200).json({ success: true, data: recipe, isMock: true });
    }
  } catch (err) {
    next(err);
  }
};

// CREATE recipe
export const createRecipe = async (req, res, next) => {
  try {
    const { title, description, ingredients, instructions, category, cuisine, cookingTime, difficulty, image, author } = req.body;

    if (getDbStatus()) {
      const recipe = await Recipe.create({
        title,
        description,
        ingredients,
        instructions,
        category,
        cuisine,
        cookingTime,
        difficulty,
        image,
        author,
      });
      return res.status(201).json({ success: true, data: recipe });
    } else {
      // Basic manual validation for mock database
      if (!title || !description || !ingredients || !instructions || !cookingTime) {
        return res.status(400).json({
          success: false,
          message: "Validation Error",
          errors: ["Title, description, ingredients, instructions, and cooking time are required."]
        });
      }

      const newRecipe = {
        _id: `mock-${Date.now()}`,
        title,
        description,
        ingredients: Array.isArray(ingredients) ? ingredients : [ingredients],
        instructions: Array.isArray(instructions) ? instructions : [instructions],
        category: category || 'Other',
        cuisine: cuisine || 'Other',
        cookingTime: Number(cookingTime),
        difficulty: difficulty || 'Medium',
        image: image || 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&q=80&w=800',
        author: author || 'Anonymous',
        createdAt: new Date()
      };

      mockRecipes.unshift(newRecipe);
      return res.status(201).json({ success: true, data: newRecipe, isMock: true });
    }
  } catch (err) {
    next(err);
  }
};

// UPDATE recipe
export const updateRecipe = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (getDbStatus()) {
      const recipe = await Recipe.findByIdAndUpdate(id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!recipe) {
        return res.status(404).json({ success: false, message: 'Recipe not found' });
      }
      return res.status(200).json({ success: true, data: recipe });
    } else {
      const index = mockRecipes.findIndex(r => r._id === id);
      if (index === -1) {
        return res.status(404).json({ success: false, message: 'Recipe not found' });
      }

      const updated = {
        ...mockRecipes[index],
        ...req.body,
        // Make sure types are maintained
        cookingTime: req.body.cookingTime !== undefined ? Number(req.body.cookingTime) : mockRecipes[index].cookingTime,
        ingredients: Array.isArray(req.body.ingredients) ? req.body.ingredients : mockRecipes[index].ingredients,
        instructions: Array.isArray(req.body.instructions) ? req.body.instructions : mockRecipes[index].instructions,
      };

      mockRecipes[index] = updated;
      return res.status(200).json({ success: true, data: updated, isMock: true });
    }
  } catch (err) {
    next(err);
  }
};

// DELETE recipe
export const deleteRecipe = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (getDbStatus()) {
      const recipe = await Recipe.findByIdAndDelete(id);
      if (!recipe) {
        return res.status(404).json({ success: false, message: 'Recipe not found' });
      }
      return res.status(200).json({ success: true, message: 'Recipe deleted successfully' });
    } else {
      const index = mockRecipes.findIndex(r => r._id === id);
      if (index === -1) {
        return res.status(404).json({ success: false, message: 'Recipe not found' });
      }

      mockRecipes.splice(index, 1);
      return res.status(200).json({ success: true, message: 'Recipe deleted successfully', isMock: true });
    }
  } catch (err) {
    next(err);
  }
};
