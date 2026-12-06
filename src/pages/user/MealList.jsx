import { useEffect, useState } from "react";
import { mealApi } from "../../api/services";
import { errorMessage } from "../../api/axios";
import MealCard from "../../components/MealCard";

export default function MealList() {
  const [meals, setMeals] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({ categoryId: "", veg: "", search: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    mealApi.categories().then((r) => setCategories(r.data)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v !== ""));
    mealApi
      .list(params)
      .then((r) => setMeals(r.data))
      .catch((e) => setError(errorMessage(e)))
      .finally(() => setLoading(false));
  }, [filters]);

  const set = (key) => (e) => setFilters({ ...filters, [key]: e.target.value });

  return (
    <section>
      <h1>Today's meals</h1>
      <div className="filters">
        <input placeholder="Search meals" value={filters.search} onChange={set("search")} />
        <select value={filters.categoryId} onChange={set("categoryId")}>
          <option value="">All diets</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <select value={filters.veg} onChange={set("veg")}>
          <option value="">Veg and non-veg</option>
          <option value="true">Veg only</option>
          <option value="false">Non-veg only</option>
        </select>
      </div>

      {error && <p className="error">{error}</p>}
      {loading ? (
        <p className="muted">Loading meals...</p>
      ) : meals.length === 0 ? (
        <p className="muted">No meals match these filters. Try a different diet or clear the search.</p>
      ) : (
        <div className="grid">{meals.map((m) => <MealCard key={m.id} meal={m} />)}</div>
      )}
    </section>
  );
}
