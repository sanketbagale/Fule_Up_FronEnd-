import { useCart } from "../context/CartContext";

export default function MealCard({ meal }) {
  const { add } = useCart();
  const soldOut = !meal.available || meal.availableQty <= 0;

  return (
    <article className="meal">
      <div
        className="meal-img"
        style={meal.imageUrl ? { backgroundImage: `url(${meal.imageUrl})` } : undefined}
      >
        <span className={`veg ${meal.veg ? "v" : "n"}`} title={meal.veg ? "Vegetarian" : "Non-vegetarian"} />
      </div>
      <div className="meal-body">
        <p className="muted small">{meal.categoryName}</p>
        <h3>{meal.name}</h3>
        <p className="macros">
          <b>{meal.calories}</b> kcal · P {meal.proteinG}g · C {meal.carbsG}g · F {meal.fatG}g
        </p>
        <div className="row between">
          <strong>₹{meal.price}</strong>
          <button className="btn" disabled={soldOut} onClick={() => add(meal)}>
            {soldOut ? "Sold out" : "Add to cart"}
          </button>
        </div>
      </div>
    </article>
  );
}
