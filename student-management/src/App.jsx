import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [students] = useState([
    {
      nim: "2301001",
      nama: "Andi Saputra",
      noHp: "081234567801",
      email: "andi@mail.com",
      alamat: "Surabaya",
      prodi: "Informatika",
      tahun: 2023,
    },
    {
      nim: "2301002",
      nama: "Budi Santoso",
      noHp: "081234567802",
      email: "budi@mail.com",
      alamat: "Malang",
      prodi: "Sistem Informasi",
      tahun: 2023,
    },
    {
      nim: "2301003",
      nama: "Citra Amelia",
      noHp: "081234567803",
      email: "citra@mail.com",
      alamat: "Lumajang",
      prodi: "Informatika",
      tahun: 2023,
    },
    {
      nim: "2401001",
      nama: "Dinda Putri",
      noHp: "081234567804",
      email: "dinda@mail.com",
      alamat: "Jember",
      prodi: "Manajemen",
      tahun: 2024,
    },
    {
      nim: "2401002",
      nama: "Eko Pratama",
      noHp: "081234567805",
      email: "eko@mail.com",
      alamat: "Kediri",
      prodi: "Informatika",
      tahun: 2024,
    },
  ]);

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <div className="container">
      <header className="header">
        <h1>Student Management</h1>
        <p className="subheader">Daftar Data Mahasiswa</p>
      </header>

      <div className="info-bar">
        <div className="badge-count">
          Total Mahasiswa: <strong>{students.length}</strong>
        </div>
        <div className="live-clock">
          Waktu Saat Ini: <strong>{currentTime.toLocaleTimeString("id-ID")}</strong>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="student-table">
          <thead>
            <tr>
              <th>NIM</th>
              <th>Nama Mahasiswa</th>
              <th>No. Hp</th>
              <th>Email</th>
              <th>Alamat</th>
              <th>Program Studi</th>
              <th>Tahun Masuk</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.nim}>
                <td>{student.nim}</td>
                <td>{student.nama}</td>
                <td>{student.noHp}</td>
                <td>
                  <a href={`mailto:${student.email}`}>{student.email}</a>
                </td>
                <td>{student.alamat}</td>
                <td>{student.prodi}</td>
                <td>{student.tahun}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;