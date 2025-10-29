"use client";
import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function RecipeGrid() {
  const [recipes, setRecipes] = useState([]);
  const [allRecipes, setAllRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("All");
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [countries, setCountries] = useState(["All"]);

  const healthyCategories = ["Vegetarian", "Vegan", "Chicken", "Beef"];

  // Fetch all recipes on mount
  useEffect(() => {
    const fetchAllRecipes = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch by categories
        const catResults = await Promise.all(
          healthyCategories.map((cat) =>
            fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${cat}`).then((r) =>
              r.json()
            )
          )
        );

        // Fetch by areas (Indian and Pakistani recipes)
        const areaResults = await Promise.all(
          ["Indian"].map((area) =>
            fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`).then((r) =>
              r.json()
            )
          )
        );

        const combined = [
          ...catResults.flatMap((r) => r.meals || []),
          ...areaResults.flatMap((r) => r.meals || [])
        ];
        const unique = Array.from(new Map(combined.map(m => [m.idMeal, m])).values());
        const shuffled = unique.sort(() => Math.random() - 0.5).slice(0, 40);

        // Fetch detailed info
        const details = await Promise.all(
          shuffled.map((m) =>
            fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${m.idMeal}`).then((r) =>
              r.json()
            )
          )
        );

        const fullRecipes = details
          .map((r) => r.meals?.[0])
          .filter(Boolean)
          .map((r) => ({
            ...r,
            ingredients: extractIngredients(r),
          }));

        setAllRecipes(fullRecipes);
        setRecipes(fullRecipes.slice(0, 6));

        // Extract unique countries
        const uniqueCountries = [...new Set(fullRecipes.map(r => r.strArea).filter(Boolean))].sort();
        setCountries(["All", ...uniqueCountries]);
      } catch (err) {
        console.error(err);
        setError("Failed to load recipes. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchAllRecipes();
  }, []);

  // Handle search
  useEffect(() => {
    if (!searchQuery.trim()) return;

    const searchRecipes = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(searchQuery)}`
        );
        const data = await res.json();
        
        if (data.meals) {
          const searchResults = data.meals.map((r) => ({
            ...r,
            ingredients: extractIngredients(r),
          }));
          setAllRecipes(searchResults);
          setRecipes(searchResults.slice(0, 6));
          
          const uniqueCountries = [...new Set(searchResults.map(r => r.strArea).filter(Boolean))].sort();
          setCountries(["All", ...uniqueCountries]);
        } else {
          setAllRecipes([]);
          setRecipes([]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    const timeout = setTimeout(searchRecipes, 500);
    return () => clearTimeout(timeout);
  }, [searchQuery]);

  // Filter by country
  useEffect(() => {
    if (selectedCountry === "All") {
      setRecipes(allRecipes.slice(0, 6));
    } else {
      const filtered = allRecipes.filter(r => r.strArea === selectedCountry);
      setRecipes(filtered.slice(0, 6));
    }
  }, [selectedCountry, allRecipes]);

  const extractIngredients = (recipe) => {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ing = recipe[`strIngredient${i}`];
      const measure = recipe[`strMeasure${i}`];
      if (ing && ing.trim()) ingredients.push(`${measure ? measure + " " : ""}${ing}`);
    }
    return ingredients;
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  };

  if (loading)
    return (
      <section className="py-16 px-6 bg-white text-center">
        <p className="text-xl text-orange-700">Loading delicious healthy recipes...</p>
      </section>
    );

  if (error)
    return (
      <section className="py-16 px-6 bg-white text-center">
        <p className="text-xl text-red-600">{error}</p>
      </section>
    );

  return (
    <section className="py-16 px-6 bg-white">
      <h2 className="text-3xl font-bold text-center text-orange-800 mb-8">
        Healthy Recipes from Around the World 🍴
      </h2>

      {/* Search Bar */}
      <div className="max-w-xl mx-auto mb-6 relative">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setSelectedCountry("All");
          }}
          placeholder="Search for healthy recipes (e.g., biryani, grilled chicken, dal)"
          className="w-full p-4 pr-12 bg-gray-100 border-2 border-orange-300 rounded-full focus:outline-none focus:border-orange-600 shadow-lg text-orange-800 placeholder-orange-400 transition-all duration-300"
        />
        <svg
          className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-orange-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>

      {/* Country Filter */}
      <div className="flex flex-wrap justify-center gap-3 mb-10 max-w-4xl mx-auto">
        {countries.map((country) => (
          <button
            key={country}
            onClick={() => setSelectedCountry(country)}
            className={`px-4 py-2 rounded-full font-medium transition-all duration-200 ${
              selectedCountry === country
                ? "bg-orange-600 text-white"
                : "bg-gray-200 text-orange-800 hover:bg-orange-100"
            }`}
          >
            {country}
          </button>
        ))}
      </div>

      {/* No Results */}
      {recipes.length === 0 && (
        <p className="text-center text-orange-600 mb-8">
          No recipes found{searchQuery ? ` for "${searchQuery}"` : selectedCountry !== "All" ? ` from ${selectedCountry}` : ""}. Try "biryani", "vegan curry", or "chicken salad".
        </p>
      )}

      {/* Recipe Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {recipes.map((r) => (
          <RecipeCard
            key={r.idMeal}
            recipe={r}
            variants={cardVariants}
            setSelectedRecipe={setSelectedRecipe}
          />
        ))}
      </div>

      {/* Recipe Modal */}
      {selectedRecipe && (
        <RecipeModal recipe={selectedRecipe} closeModal={() => setSelectedRecipe(null)} />
      )}
    </section>
  );
}

function RecipeCard({ recipe, variants, setSelectedRecipe }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      onClick={() => setSelectedRecipe(recipe)}
      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-transform duration-300 cursor-pointer hover:scale-105"
    >
      <img src={recipe.strMealThumb} alt={recipe.strMeal} className="w-full h-56 object-cover" />
      <div className="p-5">
        <h3 className="font-bold text-xl text-orange-800">{recipe.strMeal}</h3>
        <p className="text-sm text-gray-600 mt-1">
          Category: {recipe.strCategory || "N/A"} • Origin: {recipe.strArea || "N/A"}
        </p>
        <div className="mt-3">
          <h4 className="text-sm font-semibold text-gray-700">Ingredients:</h4>
          <ul className="text-sm text-gray-600 list-disc pl-5">
            {recipe.ingredients.slice(0, 4).map((ing, i) => (
              <li key={i}>{ing}</li>
            ))}
            {recipe.ingredients.length > 4 && (
              <li className="text-orange-600">
                +{recipe.ingredients.length - 4} more
              </li>
            )}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

function RecipeModal({ recipe, closeModal }) {
  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={closeModal}
    >
      <div 
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={closeModal}
          className="absolute top-4 right-4 text-gray-600 hover:text-orange-600"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <h2 className="text-2xl font-bold text-orange-800 mb-4">{recipe.strMeal}</h2>
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full h-64 object-cover rounded-lg mb-4"
        />
        <p className="text-sm text-gray-600 mb-4">
          Category: {recipe.strCategory || "N/A"} • Origin: {recipe.strArea || "N/A"}
        </p>
        <h3 className="text-lg font-semibold text-gray-700 mb-2">Ingredients</h3>
        <ul className="text-sm text-gray-600 list-disc pl-5 mb-4">
          {recipe.ingredients.map((ing, idx) => (
            <li key={idx}>{ing}</li>
          ))}
        </ul>
        <h3 className="text-lg font-semibold text-gray-700 mb-2">Instructions</h3>
        <p className="text-sm text-gray-600 whitespace-pre-line">
          {recipe.strInstructions || "No instructions available."}
        </p>
      </div>
    </div>
  );
}