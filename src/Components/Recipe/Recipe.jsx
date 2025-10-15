import React from "react";
import { IoTimeOutline } from "react-icons/io5";
import { FaFire } from "react-icons/fa6";



const Recipe = ({ recipe, handleItem}) => {
  let { ingredients } = recipe;
  ingredients = ingredients.slice(0, 3);


  return (
    <div>
      <div className="card bg-base-100 shadow-sm">
        <div className="p-4 bg-white/10 rounded-xl backdrop-blur-md inline-block">
          <img
            src={recipe.recipe_image}
            alt="example"
            className="w-100 h-80 rounded-lg object-cover"
          />
        </div>
        <div className="card-body">
          <h2 className="card-title">{recipe.recipe_name}</h2>
          <p>{recipe.short_description}</p>
          <hr />
          <div>
            <h1 className="font-bold text-2xl">
              Ingredients : {recipe.ingredients.length}
            </h1>
            <div className="flex flex-col items-start gap-y-1.5 ml-8 my-3">
              {ingredients.map((ingrid, idx) => (
                <li key={idx}>{ingrid}</li>
              ))}
            </div>
            <hr />
          </div>
          <div className="flex gap-x-15 my-1">
            <div className="flex items-center gap-x-1">
              <IoTimeOutline></IoTimeOutline>
              <p>{recipe.preparing_time} minutes</p>
            </div>
            <div className="flex items-center gap-x-1">
              <FaFire></FaFire>
              <p>{recipe.calories} calories</p>
            </div>
          </div>
          <div className="card-actions justify-start">
            <button
              onClick={() => {handleItem(recipe)}}
              className="btn btn-primary bg-[#0BE58A] text-black font-bold rounded-3xl"
            >
              Want to Cook
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Recipe;
