import React from "react";
import UserCard, { type users } from "./chat2";

const UserList: React.FC<{ users: users[] }> = ({ users }) => {
  return (
    <div style={styles.grid}>
      {users.map((u) => (
        <UserCard key={u.id} user={u} />
      ))}
    </div>
  );
};

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
    gap: "16px",
    padding: "20px",
  } as React.CSSProperties,
};

export default UserList;
