import { useEffect, useState } from "react";
import useDebounce from "./use-debounce";
import './debounce.css';

function DebounceApiCall() {
  const [searchParam, setSearchParam] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [pending, setPeinding] = useState(false);

  const debounceParamValue = useDebounce(searchParam, 1000);

  async function fetchListOfRecipes() {
    try {
      setPeinding(true);
      const apiResponse = await fetch(
        `https://dummyjson.com/recipes/search?q=${debounceParamValue}`,
      );
      const result = await apiResponse.json();

      console.log(result, "result");

      if (result && result.recipes && result.recipes.length > 0) {
        setPeinding(false);
        setRecipes(result.recipes);
      } else {
        setPeinding(false);
        setRecipes("");
      }
    } catch (error) {
      console.log(error);
      setPeinding(false);
    }
  }

  useEffect(() => {
    fetchListOfRecipes();
  }, [debounceParamValue]);

  return (
    <div className="debounce-container">
      <h1>Debounce API Call</h1>
      <div className="search-wrapper">
        <input
          type="text"
          value={searchParam}
          onChange={(event) => setSearchParam(event.target.value)}
          placeholder="Enter Recipe Name"
        />
      </div>
      {pending ? <h3>Pending ! please wait</h3> : null}

      <ul>
        {recipes && recipes.length > 0
          ? recipes.map((recipeItem) => <li>{recipeItem.name}</li>)
          : <h3>No Recipes Found! please try with different search</h3>
         }
      </ul>
    </div>
  );
}

export default DebounceApiCall;
