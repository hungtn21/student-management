import "./App.css";
import axios from "axios";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

// Bài 3: Chỉnh sửa Thông tin Học sinh
function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [stuClass, setStuClass] = useState("");

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/students/${id}`)
      .then((res) => {
        setName(res.data.name);
        setAge(res.data.age);
        setStuClass(res.data.class);
      })
      .catch((err) => console.error("Lỗi khi lấy thông tin học sinh:", err));
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();
    axios
      .put(`http://localhost:5000/api/students/${id}`, {
        name,
        age: Number(age),
        class: stuClass,
      })
      .then((res) => {
        console.log("Đã cập nhật:", res.data);
        navigate("/");
      })
      .catch((err) => console.error("Lỗi khi cập nhật:", err));
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Chỉnh sửa thông tin học sinh</h1>
        <form
          onSubmit={handleUpdate}
          style={{
            margin: "20px auto",
            display: "flex",
            flexDirection: "column",
            gap: "15px",
            width: "400px",
          }}
        >
          <input
            type="text"
            placeholder="Họ tên"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{ padding: "10px", fontSize: "16px" }}
          />
          <input
            type="number"
            placeholder="Tuổi"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
            style={{ padding: "10px", fontSize: "16px" }}
          />
          <input
            type="text"
            placeholder="Lớp"
            value={stuClass}
            onChange={(e) => setStuClass(e.target.value)}
            required
            style={{ padding: "10px", fontSize: "16px" }}
          />
          <div style={{ display: "flex", gap: "10px" }}>
            <button
              type="submit"
              style={{
                padding: "10px 20px",
                fontSize: "16px",
                cursor: "pointer",
                flex: 1,
              }}
            >
              Cập nhật
            </button>
            <button
              type="button"
              onClick={() => navigate("/")}
              style={{
                padding: "10px 20px",
                fontSize: "16px",
                cursor: "pointer",
                flex: 1,
                backgroundColor: "#6c757d",
              }}
            >
              Hủy
            </button>
          </div>
        </form>
      </header>
    </div>
  );
}

export default EditStudent;
