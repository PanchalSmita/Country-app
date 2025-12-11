import React from "react";

const FilterCountry = ({ onSelect }) => {
  const continents = [
    { id: 1, name: "Africa" },
    { id: 2, name: "Antarctica" },
    { id: 3, name: "Asia" },
    { id: 4, name: "Europe" },
    { id: 5, name: "North America" },
    { id: 6, name: "Oceania" },
    { id: 7, name: "South America" },
  ];

  const selectHandler = (e) => {
    const regionName = e.target.value;
    onSelect(regionName);
  };

  return (
    <select onChange={selectHandler}>
      <option value="All">Filter by region</option>
      {continents.map((continent) => {
        return (
          <option value={continent.name} key={continent.id}>
            {continent.name}
          </option>
        );
      })}
    </select>
  );
};

export default FilterCountry;
