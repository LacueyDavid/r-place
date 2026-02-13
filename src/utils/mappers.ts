import type { User, UserFromDB } from "../types/user";

export const mapperUserFromDBToUser = (userFromDB: UserFromDB): User => {
  return {
    id: userFromDB.id,
    username: userFromDB.username,
    email: userFromDB.email,
    password: userFromDB.password,
  };
};
