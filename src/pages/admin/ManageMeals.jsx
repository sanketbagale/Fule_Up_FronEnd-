import { useEffect, useState } from "react";
import { adminApi } from "../../api/services";
import { mealApi } from "../../api/services";
import { errorMessage } from "../../api/axios";

const empty = {
  name: "", description: "", categoryId: "", price: "", calories: "",
  proteinG: "", carbsG: "", fatG: "", imageUrl: "", veg: true, availableQty: 0,
};

export default function ManageMeals() {
  const [meals, setMeals] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [newCategory, setNewCategory] = useState("");
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");

  const loadMeals = () => mealApi.list().then((r) => setMeals(r.data)).catch((e) => setError(errorMessage(e)));
  const loadCategories = () => mealApi.categories().then((r) => setCategories(r.data));

  useEffect(() => { loadMeals(); loadCategories(); }, []);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError(""); setMsg("");
    const payload = {
      ...form,
      categoryId: Number(form.categoryId),
      price: Number(form.price),
      calories: Number(form.calories),
      proteinG: Number(form.proteinG),
      carbsG: Number(form.carbsG),
      fatG: Number(form.fatG),
      availableQty: Number(form.availableQty),
    };
    try {
      if (editingId) await adminApi.updateMeal(editingId, payload);
      else await adminApi.addMeal(payload);
      setMsg(editingId ? "Meal updated" : "Meal added");
      setForm(empty); setEditingId(null);
      loadMeals();
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  const edit = (m) => {
    setEditingId(m.id);
    setForm({ ...m, categoryId: m.categoryId });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this meal?")) return;
    try { await adminApi.deleteMeal(id); loadMeals(); } catch (err) { setError(errorMessage(err)); }
  };

  const addCategory = async () => {
    if (!newCategory.trim()) return;
    try {
      await adminApi.addCategory({ name: newCategory.trim() });
      setNewCategory(""); loadCategories();
    } catch (err) { setError(errorMessage(err)); }
  };

  return (
    <section>
      <h1>{editingId ? "Edit meal" : "Add a meal"}</h1>

      <div className="row" style={{ marginBottom: 16 }}>
        <input placeholder="New diet category (e.g. Keto)" value={newCategory} onChange={(e) => setNewCategory(e.target.value)} />
        <button type="button" className="btn ghost" onClick={addCategory}>Add category</button>
      </div>

      <form className="panel form-grid" onSubmit={onSubmit}>
        <label>Name<input name="name" value={form.name} onChange={onChange} required /></label>
        <label>Diet category
          <select name="categoryId" value={form.categoryId} onChange={onChange} required>
            <option value="">Select</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        <label>Price (₹)<input name="price" type="number" step="0.01" min="0" value={form.price} onChange={onChange} required /></label>
        <label>Calories<input name="calories" type="number" min="0" value={form.calories} onChange={onChange} /></label>
        <label>Protein (g)<input name="proteinG" type="number" step="0.1" value={form.proteinG} onChange={onChange} /></label>
        <label>Carbs (g)<input name="carbsG" type="number" step="0.1" value={form.carbsG} onChange={onChange} /></label>
        <label>Fat (g)<input name="fatG" type="number" step="0.1" value={form.fatG} onChange={onChange} /></label>
        <label>Stock<input name="availableQty" type="number" min="0" value={form.availableQty} onChange={onChange} required /></label>
        <label className="wide">Image URL<input name="imageUrl" value={form.imageUrl} onChange={onChange} /></label>
        <label className="wide">Description<textarea name="description" rows="2" value={form.description} onChange={onChange} /></label>
        <label className="check"><input name="veg" type="checkbox" checked={form.veg} onChange={onChange} /> Vegetarian</label>
        <div className="wide row">
          <button className="btn">{editingId ? "Save changes" : "Add meal"}</button>
          {editingId && <button type="button" className="btn ghost" onClick={() => { setEditingId(null); setForm(empty); }}>Cancel edit</button>}
        </div>
        {error && <p className="error wide">{error}</p>}
        {msg && <p className="ok wide">{msg}</p>}
      </form>

      <h2>All meals</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Name</th><th>Diet</th><th>Price</th><th>kcal</th><th>Stock</th><th></th></tr>
          </thead>
          <tbody>
            {meals.map((m) => (
              <tr key={m.id}>
                <td>{m.name}</td><td>{m.categoryName}</td><td>₹{m.price}</td><td>{m.calories}</td><td>{m.availableQty}</td>
                <td className="row">
                  <button className="btn ghost" onClick={() => edit(m)}>Edit</button>
                  <button className="btn ghost danger" onClick={() => remove(m.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
