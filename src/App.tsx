import { ProfileCard } from "./components/ProfileCard";
import type { User } from "./types/user";

function App() {
  const usersList: User[] = [
    { id: "1", username: "Fox", email: "fox@forest.com", role: "admin" },
    { id: "2", username: "Collie", email: "dog@farm.com", role: "user" },
  ];
  return (
    <div>
      {usersList.map((x) => {
        return <ProfileCard key={x.id} data={x} />;
      })}
    </div>
  );
}

export default App;
