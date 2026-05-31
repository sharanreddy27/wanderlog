import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Explore() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch(
      "https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital"
    )
      .then((res) => res.json())
      .then((data) => setCountries(data))
      .catch((err) => console.log(err));
  }, []);

  const addToBucketList = (country) => {
    let bucketList =
      JSON.parse(localStorage.getItem("bucketList")) || [];

    const exists = bucketList.find(
      (item) => item.name.common === country.name.common
    );

    if (!exists) {
      bucketList.push(country);

      localStorage.setItem(
        "bucketList",
        JSON.stringify(bucketList)
      );

      alert(`${country.name.common} added to Bucket List`);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  const filteredCountries = countries.filter((country) =>
    country.name.common
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Explore Countries</h1>

      <button onClick={logout}>Logout</button>

      <Link to="/bucketlist">
        <button style={{ marginLeft: "10px" }}>
          View Bucket List
        </button>
      </Link>

      <br />
      <br />

      <input
        type="text"
        placeholder="Search Country..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br />
      <br />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
        }}
      >
        {filteredCountries.map((country) => (
          <div
            key={country.name.common}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
            }}
          >
            <img
              src={country.flags.png}
              alt={country.name.common}
              width="150"
            />

            <h3>{country.name.common}</h3>

            <p>Region: {country.region}</p>

            <p>Capital: {country.capital?.[0]}</p>

            <p>Population: {country.population}</p>

            <button
              onClick={() => addToBucketList(country)}
            >
              Add To Bucket List
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Explore;