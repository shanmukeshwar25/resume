// import { useState } from "react";
// import axios from "axios";

// export const ResumeParser = () => {
//   const [form, setForm] = useState({
//     fName: "",
//     lName: "",
//     description: "",
//     pEmail: "",
//     cEmail: "",
//     phoneNumber: "",
//     department: "",
//     designation: "",
//     dob: "",
//     doj: "",
//     address: {
//       street: "",
//       city: "",
//       state: "",
//       zip: "",
//       country: "",
//     },
//   });

//   const [skills, setSkills] = useState([]);
//   const [skillInput, setSkillInput] = useState("");
//   const [uploadedFile, setUploadedFile] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleUpload = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     setUploadedFile(file);
//     setLoading(true);
//     setError("");

//     try {
//       const formData = new FormData();
//       formData.append("file", file);

//       const res = await axios.post("http://localhost:8000/upload", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       const data = res.data;

//       if (data.error) {
//         setError(data.details || "Something went wrong");
//         return;
//       }

//       setForm((prev) => ({
//         ...prev,
//         fName: data.fName || "",
//         lName: data.lName || "",
//         pEmail: data.pEmail || "",
//         phoneNumber: data.phoneNumber || "",
//         dob: data.dob || "",
//         address: {
//           street: data.address?.street || "",
//           city: data.address?.city || "",
//           state: data.address?.state || "",
//           zip: data.address?.zip || "",
//           country: data.address?.country || "",
//         },
//       }));

//       // Set skills from resume
//       if (data.skills && Array.isArray(data.skills)) {
//         setSkills(data.skills);
//       }

//     } catch (err) {
//       setError("Upload failed: " + err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleRemoveFile = () => {
//     setUploadedFile(null);
//     setError("");
//     setSkills([]);
//     const fileInput = document.getElementById("resume-upload");
//     if (fileInput) fileInput.value = "";
//     setForm({
//       fName: "",
//       lName: "",
//       description: "",
//       pEmail: "",
//       cEmail: "",
//       phoneNumber: "",
//       department: "",
//       designation: "",
//       dob: "",
//       doj: "",
//       address: { street: "", city: "", state: "", zip: "", country: "" },
//     });
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     if (name.startsWith("address.")) {
//       const key = name.split(".")[1];
//       setForm((prev) => ({
//         ...prev,
//         address: { ...prev.address, [key]: value },
//       }));
//     } else {
//       setForm((prev) => ({ ...prev, [name]: value }));
//     }
//   };

//   const handleAddSkill = () => {
//     const trimmed = skillInput.trim();
//     if (!trimmed) return;
//     if (skills.includes(trimmed)) return; // no duplicates
//     setSkills((prev) => [...prev, trimmed]);
//     setSkillInput("");
//   };

//   const handleRemoveSkill = (skillToRemove) => {
//     setSkills((prev) => prev.filter((s) => s !== skillToRemove));
//   };

//   const handleSkillKeyDown = (e) => {
//     if (e.key === "Enter") {
//       e.preventDefault();
//       handleAddSkill();
//     }
//   };

//   return (
//     <div>
//       <h2>Upload Resume</h2>

//       {!uploadedFile ? (
//         <input
//           id="resume-upload"
//           type="file"
//           accept=".pdf"
//           onChange={handleUpload}
//         />
//       ) : (
//         <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
//           <span>{uploadedFile.name}</span>
//           <button
//             onClick={handleRemoveFile}
//             title="Remove file"
//             style={{
//               background: "none",
//               border: "none",
//               cursor: "pointer",
//               color: "red",
//               fontSize: "18px",
//               lineHeight: 1,
//               padding: "0 4px",
//             }}
//           >
//             &times;
//           </button>
//         </div>
//       )}

//       {loading && <p>⏳ Parsing resume, please wait...</p>}
//       {error && <p style={{ color: "red" }}>❌ {error}</p>}

//       <h2>Employee Form</h2>

//       <input name="fName" value={form.fName} onChange={handleChange} placeholder="First Name" />
//       <input name="lName" value={form.lName} onChange={handleChange} placeholder="Last Name" />
//       <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" />
//       <input name="pEmail" value={form.pEmail} onChange={handleChange} placeholder="Personal Email" />
//       <input name="cEmail" value={form.cEmail} onChange={handleChange} placeholder="Company Email" />
//       <input name="phoneNumber" value={form.phoneNumber} onChange={handleChange} placeholder="Phone Number" />
//       <input name="department" value={form.department} onChange={handleChange} placeholder="Department" />
//       <input name="designation" value={form.designation} onChange={handleChange} placeholder="Designation" />

//       <label>Date of Birth</label>
//       <input type="date" name="dob" value={form.dob} onChange={handleChange} />

//       <label>Date of Joining</label>
//       <input type="date" name="doj" value={form.doj} onChange={handleChange} />

//       <h3>Address</h3>
//       <input name="address.street" value={form.address.street} onChange={handleChange} placeholder="Street" />
//       <input name="address.city" value={form.address.city} onChange={handleChange} placeholder="City" />
//       <input name="address.state" value={form.address.state} onChange={handleChange} placeholder="State" />
//       <input name="address.zip" value={form.address.zip} onChange={handleChange} placeholder="Zip" />
//       <input name="address.country" value={form.address.country} onChange={handleChange} placeholder="Country" />

//       {/* Skills Section */}
//       <h3>Skills</h3>

//       <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "10px" }}>
//         {skills.map((skill) => (
//           <span
//             key={skill}
//             style={{
//               display: "inline-flex",
//               alignItems: "center",
//               gap: "4px",
//               backgroundColor: "#e0e7ff",
//               color: "#3730a3",
//               padding: "4px 10px",
//               borderRadius: "999px",
//               fontSize: "13px",
//               fontWeight: 500,
//             }}
//           >
//             {skill}
//             <button
//               onClick={() => handleRemoveSkill(skill)}
//               style={{
//                 background: "none",
//                 border: "none",
//                 cursor: "pointer",
//                 color: "#3730a3",
//                 fontSize: "14px",
//                 lineHeight: 1,
//                 padding: "0",
//                 marginLeft: "2px",
//               }}
//             >
//               &times;
//             </button>
//           </span>
//         ))}
//       </div>

//       <div style={{ display: "flex", gap: "8px" }}>
//         <input
//           value={skillInput}
//           onChange={(e) => setSkillInput(e.target.value)}
//           onKeyDown={handleSkillKeyDown}
//           placeholder="Add a skill..."
//           style={{ flex: 1 }}
//         />
//         <button
//           onClick={handleAddSkill}
//           style={{
//             padding: "6px 14px",
//             backgroundColor: "#3730a3",
//             color: "white",
//             border: "none",
//             borderRadius: "6px",
//             cursor: "pointer",
//             fontSize: "18px",
//             lineHeight: 1,
//           }}
//         >
//           +
//         </button>
//       </div>
//     </div>
//   );
// };

import { useState } from "react";
import axios from "axios";

export const ResumeParser = () => {
  const [form, setForm] = useState({
    fName: "",
    lName: "",
    description: "",
    pEmail: "",
    cEmail: "",
    phoneNumber: "",
    department: "",
    designation: "",
    dob: "",
    doj: "",
    address: {
      street: "",
      city: "",
      state: "",
      zip: "",
      country: "",
    },
  });

  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");
  const [uploadedFile, setUploadedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadedFile(file);
    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await axios.post("http://localhost:8000/upload", formData);
      const data = res.data;

      if (data.error) {
        setError(data.details || "Something went wrong");
        return;
      }

      setForm((prev) => ({
        ...prev,
        fName: data.fName || "",
        lName: data.lName || "",
        pEmail: data.pEmail || "",
        phoneNumber: data.phoneNumber || "",
        dob: data.dob || "",
        address: {
          street: data.address?.street || "",
          city: data.address?.city || "",
          state: data.address?.state || "",
          zip: data.address?.zip || "",
          country: data.address?.country || "",
        },
      }));

      if (Array.isArray(data.skills)) {
        setSkills(data.skills);
      }

    } catch (err) {
      setError("Upload failed: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFile = () => {
    setUploadedFile(null);
    setSkills([]);
    setError("");
    document.getElementById("resume-upload").value = "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name.startsWith("address.")) {
      const key = name.split(".")[1];
      setForm((prev) => ({
        ...prev,
        address: { ...prev.address, [key]: value },
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleAddSkill = () => {
    const trimmed = skillInput.trim();
    if (!trimmed || skills.includes(trimmed)) return;
    setSkills([...skills, trimmed]);
    setSkillInput("");
  };

  const handleRemoveSkill = (skill) => {
    setSkills(skills.filter((s) => s !== skill));
  };

  return (
    <div style={styles.container}>
      <h2>Upload Resume</h2>

      {!uploadedFile ? (
        <input type="file" accept=".pdf" onChange={handleUpload} />
      ) : (
        <div style={styles.fileBox}>
          <span>{uploadedFile.name}</span>
          <button style={styles.removeBtn} onClick={handleRemoveFile}>×</button>
        </div>
      )}

      {loading && <p style={{ color: "blue" }}>Parsing resume...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <h2>Employee Form</h2>

      <div style={styles.grid}>
        <input name="fName" value={form.fName} onChange={handleChange} placeholder="First Name" />
        <input name="lName" value={form.lName} onChange={handleChange} placeholder="Last Name" />
        <input name="pEmail" value={form.pEmail} onChange={handleChange} placeholder="Personal Email" />
        <input name="cEmail" value={form.cEmail} onChange={handleChange} placeholder="Company Email" />
        <input name="phoneNumber" value={form.phoneNumber} onChange={handleChange} placeholder="Phone Number" />
        <input name="department" value={form.department} onChange={handleChange} placeholder="Department" />
        <input name="designation" value={form.designation} onChange={handleChange} placeholder="Designation" />
      </div>

      <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" />

      <div style={styles.flex}>
        <input type="date" name="dob" value={form.dob} onChange={handleChange} />
        <input type="date" name="doj" value={form.doj} onChange={handleChange} />
      </div>

      <h3>Address</h3>

      <div style={styles.grid}>
        <input name="address.street" value={form.address.street} onChange={handleChange} placeholder="Street" />
        <input name="address.city" value={form.address.city} onChange={handleChange} placeholder="City" />
        <input name="address.state" value={form.address.state} onChange={handleChange} placeholder="State" />
        <input name="address.zip" value={form.address.zip} onChange={handleChange} placeholder="Zip" />
        <input name="address.country" value={form.address.country} onChange={handleChange} placeholder="Country" />
      </div>

      <h3>Skills</h3>

      <div style={styles.skillWrap}>
        {skills.map((skill) => (
          <span key={skill} style={styles.skill}>
            {skill}
            <button style={styles.skillBtn} onClick={() => handleRemoveSkill(skill)}>×</button>
          </span>
        ))}
      </div>

      <div style={styles.flex}>
        <input
          value={skillInput}
          onChange={(e) => setSkillInput(e.target.value)}
          placeholder="Add skill"
          style={{ flex: 1 }}
        />
        <button style={styles.addBtn} onClick={handleAddSkill}>+</button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "900px",
    margin: "40px auto",
    padding: "20px",
    background: "#f9fafb",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
  },
  flex: {
    display: "flex",
    gap: "10px",
    marginBottom: "10px",
  },
  fileBox: {
    display: "flex",
    justifyContent: "space-between",
    background: "#eef2ff",
    padding: "10px",
    borderRadius: "6px",
  },
  removeBtn: {
    background: "none",
    border: "none",
    color: "red",
    fontSize: "18px",
    cursor: "pointer",
  },
  skillWrap: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginBottom: "10px",
  },
  skill: {
    background: "#e0e7ff",
    padding: "5px 10px",
    borderRadius: "20px",
    display: "flex",
    alignItems: "center",
    gap: "5px",
  },
  skillBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
  },
  addBtn: {
    padding: "8px 14px",
    background: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};