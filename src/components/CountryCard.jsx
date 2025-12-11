import React from "react";
import { Link } from "react-router-dom";
import "./CountryCard.css";

const CountryCard = ({ country, style }) => {
  return (
    <div className="country-card" style={style}>
      <img src={country.flags.svg} alt={country.name.common} className="flag" />
      <div className="info">
        <h2>{country.name.common}</h2>
        <p>
          <strong>Population:</strong> {country.population.toLocaleString()}
        </p>
        <p>
          <strong>Region:</strong> {country.region}
        </p>
        <p>
          <strong>Independent:</strong> {country.independent ? "Yes" : "No"}
        </p>
        <p>
          <strong>Code:</strong> {country.cca3}
        </p>
        <p>
          <strong>Borders:</strong>{" "}
          {country.borders
            ? country.borders.map((b) => (
                <span key={b}>
                  <Link to={`/country/${b}`}>{b}</Link>{" "}
                </span>
              ))
            : "None"}
        </p>
      </div>
    </div>
  );
};

export default CountryCard;
