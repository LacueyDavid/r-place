import type { User } from "../types/user";

interface ProfileCardProps {
  data: User;
}

export const ProfileCard = ({ data }: ProfileCardProps) => {
  return (
    <div>
      <h2> {data.username} </h2>
    </div>
  );
};
