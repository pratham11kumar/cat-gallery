// import { useEffect, useState } from "react";

// function App() {
//   const [cats, setCats] = useState([]);
//   const [loading, setLoading] = useState(false);

//  const fetchCats = async () => {
//   try {
//     setLoading(true);

//     const res = await fetch(
//       "https://api.freeapi.app/api/v1/public/cats?page=1&limit=10"
//     );
//     const data = await res.json();

//     console.log("FULL DATA:", data);

//     const catsArray = data?.data?.data || [];

//     console.log("CATS ARRAY:", catsArray);

//     setCats(catsArray);
//   } catch (error) {
//     console.error("Error:", error);
//   } finally {
//     setLoading(false);
//   }
// };
//   useEffect(() => {
//     fetchCats();
//   }, []);

//   return (
//     <div className="app">
//       <h1>🐱 Cat Gallery</h1>

//       {loading ? (
//         <p>Loading...</p>
//       ) : cats.length > 0 ? (
//         <div className="grid">
//         {cats.map((cat) => (
//   <div key={cat.id} className="card">
//     <img
//       src={
//         cat.image?.url ||
//         "https://cdn2.thecatapi.com/images/MTY3ODIyMQ.jpg"
//       }
//       alt={cat.name}
//       className="cat-img"
//     />
//     <p>{cat.name}</p>
//   </div>
// ))}
//         </div>
//       ) : (
//         <p>No cats found</p>
//       )}

//       <button onClick={fetchCats}>Refresh Cats</button>
//     </div>
//   );
// }

// export default App;

import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [cats, setCats] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const fetchCats = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        "https://api.freeapi.app/api/v1/public/cats?page=1&limit=20"
      );
      const data = await res.json();

      const catsArray = data?.data?.data || [];

      setCats(catsArray);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCats();
  }, []);

  // 🔍 search filter
  const filteredCats = cats.filter((cat) =>
    cat.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1>🐱 Cat Gallery</h1>

      {/* 🔍 Search */}
      <input
        type="text"
        placeholder="Search cats..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />

      {loading ? (
        <div className="grid">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="card skeleton"></div>
          ))}
        </div>
      ) : filteredCats.length > 0 ? (
        <div className="grid">
          {filteredCats.map((cat) => (
            <div key={cat.id} className="card">
              <img
                src={
                  cat.image?.url ||
                  "https://cdn2.thecatapi.com/images/MTY3ODIyMQ.jpg"
                }
                alt={cat.name}
                className="cat-img"
              />
              <p>{cat.name}</p>
            </div>
          ))}
        </div>
      ) : (
        <p>No cats found</p>
      )}

      <button onClick={fetchCats}>Refresh Cats</button>
    </div>
  );
}

export default App;


        // "https://api.freeapi.app/api/v1/public/cats?query=sociable&page=1&limit=10"