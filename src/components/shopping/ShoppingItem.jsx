export default function ShoppingItem({ item, quantidade }) {
  return (
    <div className="shopping-card">
      <h3>{item}</h3>
      <h6>{quantidade}</h6>
    </div>
  );
}