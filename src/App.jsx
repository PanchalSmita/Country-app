import { useEffect, useState } from "react";
import "./App.css";
import CountryList from "./components/CountryList";
import SearchBar from "./components/SearchBar";
import FilterCountry from "./components/FilterCountry";
import SortDropdown from "./components/SortDropdown";
import IndependentFilter from "./components/IndependentFilter"; 
import { Routes, Route } from "react-router-dom"; 
import CountryDetails from "./components/CountryDetails"; 

const API_URL = "https://restcountries.com/v3.1";

function App() {
  const [countries, setCountries] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [independentFilter, setIndependentFilter] = useState(""); 

  useEffect(() => {
    fetchCountries();
  }, []);

  const fetchCountries = async () => {
    try {
      const response = await fetch(
        `${API_URL}/all?fields=name,cca3,flags,region,borders,independent,population,code`
      );
      const data = await response.json();

      if (data) {
        const updated = data.map((c) => ({
          ...c,
          code: c.cca3,
          borders: c.borders && c.borders.length > 0 ? c.borders : null,
        }));

        setCountries(updated);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const filteredCountries = countries
    .filter((country) =>
      country.name.common.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter((country) => {
      if (independentFilter === "independent")
        return country.independent === true;
      if (independentFilter === "dependent")
        return country.independent === false;
      return true;
    })
    .sort((a, b) => {
      return sortOrder === "ascending"
        ? a.name.common.localeCompare(b.name.common)
        : b.name.common.localeCompare(a.name.common);
    });

  const getCountryByRegion = async (regionName) => {
    try {
      if (regionName === "All") {
        fetchCountries();
        return;
      }

      const response = await fetch(`${API_URL}/region/${regionName}`);
      const data = await response.json();

      const updated = data.map((c) => ({
        ...c,
        code: c.cca3,
        borders: c.borders && c.borders.length > 0 ? c.borders : null,
      }));

      setCountries(updated);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSortChange = (e) => {
    setSortOrder(e.target.value);
  };

  return (
    <>
      <div className="app">
        <SearchBar setSearchTerm={setSearchTerm} />
        <div className="filter">
          <div className="sort-filter">
            <IndependentFilter onSelect={setIndependentFilter} />
          </div>
          <div className="sort-filter">
            <FilterCountry onSelect={getCountryByRegion} />
            <SortDropdown
              sortOrder={sortOrder}
              onSortChange={handleSortChange}
            />
          </div>
        </div>

        <Routes>
          <Route
            path="/"
            element={<CountryList countries={filteredCountries} />}
          />
          <Route
            path="/country/:countryName"
            element={<CountryDetails countries={countries} />}
          />
        </Routes>
      </div>
    </>
  );
}

export default App;
