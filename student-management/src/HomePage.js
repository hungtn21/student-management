import "./App.css";
import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [stuClass, setStuClass] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortAsc, setSortAsc] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = () => {
    axios
      .get("http://localhost:5000/api/students")
      .then((response) => setStudents(response.data))
      .catch((error) => console.error("Lỗi khi fetch danh sách:", error));
  };
  // Bài 2: Thêm Chức năng Thêm Học sinh Mới
  const handleAddStudent = (e) => {
    e.preventDefault();
    const newStu = { name, age: Number(age), class: stuClass };
    axios
      .post("http://localhost:5000/api/students", newStu)
      .then((res) => {
        console.log("Đã thêm:", res.data);
        setStudents((prev) => [...prev, res.data]);
        setName("");
        setAge("");
        setStuClass("");
      })
      .catch((err) => console.error("Lỗi khi thêm:", err));
  };

  // Bài 4: Thêm Chức năng Xóa Học sinh
  const handleDelete = (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa học sinh này?")) return;
    axios
      .delete(`http://localhost:5000/api/students/${id}`)
      .then((res) => {
        console.log(res.data.message);
        setStudents((prevList) => prevList.filter((s) => s._id !== id));
      })
      .catch((err) => console.error("Lỗi khi xóa:", err));
  };

  // Bài 5: Tìm Kiếm Học sinh theo Tên
  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Bài 6: Sắp Xếp Danh Sách Học sinh theo Tên
  const sortedStudents = [...filteredStudents].sort((a, b) => {
    const nameA = a.name.toLowerCase();
    const nameB = b.name.toLowerCase();
    if (nameA < nameB) return sortAsc ? -1 : 1;
    if (nameA > nameB) return sortAsc ? 1 : -1;
    return 0;
  });

  return (
    <div className="App">
      <header className="App-header">
        <h1>Danh sách học sinh</h1>

        {/* Ô tìm kiếm */}
        <div style={{ margin: "20px auto", width: "80%" }}>
          <input
            type="text"
            placeholder="Tìm kiếm theo tên..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              padding: "10px",
              fontSize: "16px",
              width: "100%",
              borderRadius: "4px",
              border: "1px solid #ddd",
            }}
          />
        </div>

        {/* Nút sắp xếp */}
        <div style={{ margin: "10px auto", width: "80%" }}>
          <button
            onClick={() => setSortAsc((prev) => !prev)}
            style={{
              padding: "10px 20px",
              fontSize: "16px",
              cursor: "pointer",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "4px",
            }}
          >
            Sắp xếp theo tên: {sortAsc ? "A → Z" : "Z → A"}
          </button>
        </div>

        {/* Form thêm học sinh */}
        <form
          onSubmit={handleAddStudent}
          style={{
            margin: "20px auto",
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <input
            type="text"
            placeholder="Họ tên"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{ padding: "8px", fontSize: "16px" }}
          />
          <input
            type="number"
            placeholder="Tuổi"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
            style={{ padding: "8px", fontSize: "16px" }}
          />
          <input
            type="text"
            placeholder="Lớp"
            value={stuClass}
            onChange={(e) => setStuClass(e.target.value)}
            required
            style={{ padding: "8px", fontSize: "16px" }}
          />
          <button
            type="submit"
            style={{ padding: "8px 16px", fontSize: "16px", cursor: "pointer" }}
          >
            Thêm học sinh
          </button>
        </form>

        {sortedStudents.length === 0 ? (
          <p>
            {students.length === 0
              ? "Chưa có học sinh nào"
              : "Không tìm thấy học sinh nào phù hợp"}
          </p>
        ) : (
          <table
            style={{
              margin: "20px auto",
              borderCollapse: "collapse",
              width: "80%",
            }}
          >
            <thead>
              <tr>
                <th style={{ border: "1px solid white", padding: "10px" }}>
                  Họ tên
                </th>
                <th style={{ border: "1px solid white", padding: "10px" }}>
                  Tuổi
                </th>
                <th style={{ border: "1px solid white", padding: "10px" }}>
                  Lớp
                </th>
                <th style={{ border: "1px solid white", padding: "10px" }}>
                  Hành động
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedStudents.map((student) => (
                <tr key={student._id}>
                  <td style={{ border: "1px solid white", padding: "10px" }}>
                    {student.name}
                  </td>
                  <td style={{ border: "1px solid white", padding: "10px" }}>
                    {student.age}
                  </td>
                  <td style={{ border: "1px solid white", padding: "10px" }}>
                    {student.class}
                  </td>
                  <td style={{ border: "1px solid white", padding: "10px" }}>
                    <button
                      onClick={() => navigate(`/edit/${student._id}`)}
                      style={{
                        padding: "5px 15px",
                        fontSize: "14px",
                        cursor: "pointer",
                        backgroundColor: "#28a745",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        marginRight: "5px",
                      }}
                    >
                      Sửa
                    </button>
                    <button
                      onClick={() => handleDelete(student._id)}
                      style={{
                        padding: "5px 15px",
                        fontSize: "14px",
                        cursor: "pointer",
                        backgroundColor: "#dc3545",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                      }}
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </header>
    </div>
  );
}

export default HomePage;
