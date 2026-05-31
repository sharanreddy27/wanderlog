function BucketList() {
  const bucketList =
    JSON.parse(localStorage.getItem("bucketList")) || [];

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Bucket List</h1>

      {bucketList.length === 0 ? (
        <p>No countries added yet.</p>
      ) : (
        bucketList.map((country) => (
          <div
            key={country.name.common}
            style={{
              border: "1px solid gray",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <img
              src={country.flags.png}
              alt={country.name.common}
              width="120"
            />

            <h3>{country.name.common}</h3>

            <p>Region: {country.region}</p>

            <p>
              Capital: {country.capital?.[0]}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default BucketList;