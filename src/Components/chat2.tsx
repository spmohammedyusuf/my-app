import React from "react";

export type users = {
  id: string;
  name: string;
  email: string;
  age: number;
  address: string;
  photo: string;
};

const UserCard: React.FC<{ user: users }> = ({ user }) => {
  return (
    <article style={styles.card}>
      <img src={user.photo} alt={user.name} style={styles.photo} />
      <h3 style={styles.name}>{user.name}</h3>

      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>Age:</strong> {user.age}
      </p>
      <p>
        <strong>Address:</strong> {user.address}
      </p>
    </article>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  card: {
    padding: "16px",
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  photo: {
    width: "110px",
    height: "110px",
    borderRadius: "50%",
    marginBottom: "10px",
  },
  name: {
    margin: "6px 0",
  },
};

export default UserCard;
