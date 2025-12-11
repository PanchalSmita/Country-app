const IndependentFilter = ({ onSelect }) => {
  return (
    <select onChange={(e) => onSelect(e.target.value)}>
      <option value="">Filter by Independence</option>
      <option value="independent">Independent</option>
      <option value="dependent">Dependent</option>
    </select>
  );
};

export default IndependentFilter;
