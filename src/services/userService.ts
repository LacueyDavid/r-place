import type { User, UserFromDB } from "../types/user";
import { mapperUserFromDBToUser } from "../utils/mappers.ts";

export const fetchUserProfile = async (
  userId: string,
): Promise<User | null> => {
  try {
    const response = await fetch(`http://localhost:5000/user/${userId}`);
    if (!response.ok) {
      console.log(`Erreur API: ${response.status}`);
      return null;
    }
    const data: UserFromDB = await response.json();
    return mapperUserFromDBToUser(data);
  } catch (error) {
    console.error("Impossible de contacter l'API", error);
    return null;
  }
};
