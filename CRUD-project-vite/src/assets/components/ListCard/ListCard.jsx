import { useEffect } from "react";
import { useState } from "react";
import CustomButton from "../CustomButton/CustomButton";
import CustomInput from "../CustomInput/CustomInput";
import styles from "./listCard.module.scss";

const ListCard = () => {
  const [users, setUsers] = useState([]);
  const [inputValue, setInputValue] = useState({
    id: "",
    username: "",
    email: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );
      const data = await response.json();
      console.log(data);
      setUsers(data);
    };

    fetchData();
  }, []);

  const handleChange = (e, lable) => {
    if (lable === "username")
      setInputValue((prev) => {
        return { ...inputValue, username: e.target.value };
      });
    else if (lable === "email")
      setInputValue((prev) => {
        return { ...inputValue, email: e.target.value };
      });
    console.log(inputValue);
  };

  const handleClick = (username, lable) => {
    if (lable === "delete") {
      setUsers(
        users.reduce((acc, user) => {
          if (user.username !== username) {
            acc.push({ ...user, id: acc.length + 1 });
          }
          return acc;
        }, [])

        // .filter((user) => user.username !== username)
        // .map((item) => {
        //   return { ...item, id: i++ };
        // })
      );
      console.log("delete function", users);
    } else if (lable === "add") {
      const newUser = { ...inputValue, id: users.length + 1 };
      setUsers((prev) => {
        return [...prev, newUser];
      });
      setInputValue({ id: "", username: "", email: "" });
      console.log("add function", users);
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.addBox}>
        <CustomInput
          lable="Username"
          value={inputValue.username}
          onChange={(e) => handleChange(e, "username")}
        />
        <CustomInput
          lable="Email"
          value={inputValue.email}
          onChange={(e) => handleChange(e, "email")}
        />
        <CustomButton
          lable="Add"
          style="add"
          onClick={() => handleClick("", "add")}
        />
      </div>

      <div className={styles.listTable}>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>USERNAME</th>
              <th>EMAIL</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.email}>
                <td>{user.id}</td>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>
                  <CustomButton
                    lable="delete"
                    style="delete"
                    onClick={() => handleClick(user.username, "delete")}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ListCard;
