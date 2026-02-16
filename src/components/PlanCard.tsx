const PlanCard = ({ plan, price, onSelect }: { plan: string; price: string; onSelect: () => void }) => (
    <div className="p-4 border rounded shadow hover:shadow-lg transition">
      <h2 className="text-lg font-bold">{plan}</h2>
      <p>{price}</p>
      <button className="mt-2 px-4 py-2 bg-green-600 text-white rounded" onClick={onSelect}>
        Select Plan
      </button>
    </div>
  );
  
  export default PlanCard;
  