
import { createContext, useState } from "react";

export const StudentContext = createContext();

export const StudentProvider = ({ children }) => {
  const [favourites, setFavourites] = useState([]);

  // Add student to favourites
  const addFavourite = (student) => {
    const alreadyExists = favourites.some(
      (item) => item.id === student.id
    );

    if (!alreadyExists) {
      setFavourites([...favourites, student]);
    }
  };

  // Remove student from favourites
  const removeFavourite = (id) => {
    setFavourites(
      favourites.filter((student) => student.id !== id)
    );
  };

  return (
    <StudentContext.Provider
      value={{
        favourites,
        addFavourite,
        removeFavourite
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};
