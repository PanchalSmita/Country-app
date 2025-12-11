import { useParams, Link } from "react-router-dom";
import "./CountryDetails.css";

const CountryDetails = ({ countries }) => {
  const { countryName } = useParams();

  const country = countries.find(
    (c) =>
      c.name.common.toLowerCase() === countryName.toLowerCase() ||
      c.cca3.toLowerCase() === countryName.toLowerCase()
  );

  if (!country) return <h2>Country not found</h2>;

  return (
    <div className="details-page">
      <button onClick={() => window.history.back()} className="back-button">  Back</button>
      <img src={country.flags.svg} alt={country.name.common} width="300" />

      <h1>{country.name.common}</h1>
      <p>
        <strong>Code:</strong> {country.code}
      </p>
      <p>
        <strong>Region:</strong> {country.region}
      </p>
      <p>
        <strong>Population:</strong> {country.population.toLocaleString()}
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
  );
};

export default CountryDetails;
