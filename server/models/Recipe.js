import mongoose from 'mongoose';

const RecipeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Recipe title is required'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Recipe description is required'],
    trim: true,
  },
  ingredients: {
    type: [String],
    required: [true, 'Recipe ingredients are required'],
    validate: {
      validator: function(v) {
        return Array.isArray(v) && v.length > 0;
      },
      message: 'At least one ingredient is required',
    }
  },
  instructions: {
    type: [String],
    required: [true, 'Recipe instructions are required'],
    validate: {
      validator: function(v) {
        return Array.isArray(v) && v.length > 0;
      },
      message: 'At least one instruction step is required',
    }
  },
  category: {
    type: String,
    trim: true,
    default: 'Other',
  },
  cuisine: {
    type: String,
    trim: true,
    default: 'Other',
  },
  cookingTime: {
    type: Number,
    required: [true, 'Cooking time is required'],
    min: [1, 'Cooking time must be at least 1 minute'],
  },
  difficulty: {
    type: String,
    enum: {
      values: ['Easy', 'Medium', 'Hard'],
      message: '{VALUE} is not a valid difficulty level',
    },
    default: 'Medium',
  },
  image: {
    type: String,
    trim: true,
    default: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&q=80&w=800',
  },
  author: {
    type: String,
    trim: true,
    default: 'Anonymous',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

// Enable text search index on title and description
RecipeSchema.index({ title: 'text', description: 'text' });

const Recipe = mongoose.model('Recipe', RecipeSchema);

export default Recipe;
