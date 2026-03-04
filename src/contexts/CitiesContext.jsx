////////this way with context and useRedecer///////////////////////
import { createContext, useCallback, useContext, useEffect, useReducer } from "react";

const CitiesContext = createContext();

const intialStates = {
  cities: [],
  isLoading: false,
  currentCity: {},
  error: false,
};
function reducer(state, action) {
  switch (action.type) {
    case "cities/loaded":
      return {
        ...state,
        cities: action.payload,
        isLoading: false,
      };
    case "city/loaded":
      return {
        ...state,
        currentCity: action.payload,
        isLoading: false,
      };
    case "city/created":
      return {
        ...state,
        isLoading: false,
        cities: [...state.cities, action.payload],
        currentCity: action.payload,
      };
    case "city/deleted":
      return {
        ...state,
        cities: state.cities.filter((city) => city.id !== action.payload),
        isLoading: false,
        currentCity: {},
      };
    case "loading":
      return {
        ...state,
        isLoading: true,
      };
    case "rejected":
      return {
        ...state,
        error: action.payload,
      };
  }
}

function CitiesProvider({ children }) {
  const [{ cities, isLoading, currentCity }, dispatch] = useReducer(
    reducer,
    intialStates
  );
  // const [cities, setCities] = useState([]);
  // const [isLoading, setIsloading] = useState(false);
  // const [currentCity, setCurrentCity] = useState({});

  const Base_URL = "http://localhost:9000";

  useEffect(function () {
    async function fetchCities() {
      try {
        dispatch({ type: "loading" });
        const res = await fetch(`${Base_URL}/cities`);
        const data = await res.json();
        dispatch({ type: "cities/loaded", payload: data });
      } catch (error) {
        dispatch({ type: "rejected", payload: error });
      }
    }

    fetchCities();
  }, []);

const getCity= useCallback(  async function getCity(id) {
    if (Number(id) === currentCity.id) return;
    try {
      dispatch({ type: "loading" });
      const res = await fetch(`${Base_URL}/cities/${id}`);
      const data = await res.json();

      dispatch({ type: "city/loaded", payload: data });
    } catch (error) {
      dispatch({ type: "rejected", payload: error });
    }
  },[currentCity.id])

  async function createCity(newCity) {
    try {
      dispatch({ type: "loading" });
      const res = await fetch(`${Base_URL}/cities`, {
        method: "POST",
        body: JSON.stringify(newCity),
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await res.json();

      dispatch({ type: "city/created", payload: data });
    } catch (error) {
      dispatch({ type: "rejected", payload: error });
    }
  }
  async function deleteCity(id) {
    try {
      dispatch({ type: "loading" });
      await fetch(`${Base_URL}/cities/${id}`, {
        method: "DELETE",
      });

      dispatch({ type: "city/deleted", payload: id });
    } catch (error) {
      dispatch({ type: "rejected", payload: error });
    }
  }

  return (
    <CitiesContext.Provider
      value={{
        cities,
        isLoading,
        currentCity,
        getCity,
        createCity,
        deleteCity,
      }}
    >
      {children}
    </CitiesContext.Provider>
  );
}

function useCities() {
  const context = useContext(CitiesContext);
  if (context === undefined)
    throw new Error("you used CitiesContext outside of the CitiesProvider");
  return context;
}

export { CitiesProvider, useCities };

//////////////////////// This way with context and useState///////////////////
// import { createContext, useContext, useEffect, useState } from "react";

// const CitiesContext = createContext();

// function CitiesProvider({ children }) {
//   const [cities, setCities] = useState([]);
//   const [isLoading, setIsloading] = useState(false);
//   const [currentCity, setCurrentCity] = useState({});

//   const Base_URL = "http://localhost:9000";

//   useEffect(function () {
//     async function fetchCities() {
//       try {
//         setIsloading(true);
//         const res = await fetch(`${Base_URL}/cities`);
//         const data = await res.json();
//         setCities(data);
//       } catch (error) {
//         console.log(error);
//       } finally {
//         setIsloading(false);
//       }
//     }

//     fetchCities();
//   }, []);

//   async function getCity(id) {
//     try {
//       setIsloading(true);
//       const res = await fetch(`${Base_URL}/cities/${id}`);
//       const data = await res.json();

//       setCurrentCity(data);
//     } catch (error) {
//       console.log(error);
//     } finally {
//       setIsloading(false);
//     }
//   }

//   async function createCity(newCity) {
//     try {
//       setIsloading(true);
//       const res = await fetch(`${Base_URL}/cities`, {
//         method: "POST",
//         body: JSON.stringify(newCity),
//         headers: {
//           "Content-Type": "application/json",
//         },
//       });
//       const data = await res.json();

//       setCities((cities) => [...cities, data]);
//     } catch (error) {
//       console.log(error);
//     } finally {
//       setIsloading(false);
//     }
//   }
//   async function deleteCity(id) {
//     try {
//       setIsloading(true);
//       await fetch(`${Base_URL}/cities/${id}`, {
//         method: "DELETE",
//       });

//       setCities((cities) => cities.filter((city) => city.id !== id));
//     } catch (error) {
//       console.log(error);
//     } finally {
//       setIsloading(false);
//     }
//   }

//   return (
//     <CitiesContext.Provider
//       value={{
//         cities,
//         isLoading,
//         currentCity,
//         getCity,
//         createCity,
//         deleteCity,
//       }}
//     >
//       {children}
//     </CitiesContext.Provider>
//   );
// }

// function useCities() {
//   const context = useContext(CitiesContext);
//   if (context === undefined)
//     throw new Error("you used CitiesContext outside of the CitiesProvider");
//   return context;
// }

// export { CitiesProvider, useCities };
