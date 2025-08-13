import React, { useState } from "react";
import Formstyle from "./Form.module.scss";
import Tick from "./../assests/check.png";
import Table from "../table/Table";
import { IoMdCloseCircle } from "react-icons/io";

import { FaEye, FaEyeSlash } from "react-icons/fa";
import * as Yup from "yup";

const Form = () => {
  const [form, setForm] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setpassword] = useState("");
  const [contact, setContact] = useState("");
  const [location, setLocation] = useState("");
  const [gender, setGender] = useState("");
  const [popup, setPopup] = useState(false);
  const [table, setTable] = useState(false);
  const [edit, showEdit] = useState(false);
  const [showPassword, setShowpassword] = useState(false);
  const [updatedItem, setUpdatedItem] = useState(null);

  const [errors, setErrors] = useState({});

  const validationschema = Yup.object({
    name: Yup.string().required("Name is required"),
    email: Yup.string()

      .required("Email is required")
      .email("Invalid email format"),
    password: Yup.string().required("Password is required"),
    // .matches(/[A-Z]/, "One uppercase letter required")
    // .matches(/[a-z]/, "One lowercase letter required")
    // .matches(/[0-9]/, "One number required")
    // .matches(/[^a-zA-Z0-9]/, "One special character required"),
    contact: Yup.string()
      .required("contect is required")
      .matches(/^[0-9]{10}$/, "Contact must be exactly 10 digits"),
    location: Yup.string().required("location is required"),
    gender: Yup.string().required("Gender is required"),
  });

  const handlesubmit = async (e) => {
    e.preventDefault();
    const data = {
      name,
      email,
      password,
      contact,
      location,
      gender,
    };
    setForm([...form, data]);
    console.log(form);

    try {
      await validationschema.validate(data, { abortEarly: false });
      setErrors({});
      setName("");
      setpassword("");
      setContact("");
      setLocation("");
      setGender("");
      setEmail("");

      //  Show popup
      setPopup(true);
    } catch (error) {
      const newerror = {};
      error.inner.forEach((err) => {
        newerror[err.path] = err.message;
      });
      setErrors(newerror); //shows only relevant field errors
    }
  };

  const handleedit = (item) => {
    showEdit(true);
    setName(item.name);
    setEmail(item.email);
    setpassword(item.password);
    setContact(item.contact);
    setLocation(item.location);
    setGender(item.gender);
  };

  const handleshow = () => {
    setTable(true);
    setPopup(false);
  };

  const togglepassword = () => {
    setShowpassword(!showPassword);
  };

  const handleupdate = (updatedItem) => {
    if (!updatedItem || !updatedItem.id) {
      console.error("Invalid updated item:", updatedItem);
      return;
    }

    setForm((prevForm) =>
      prevForm.map((item) => (item.id === updatedItem.id ? updatedItem : item))
    );
    setPopup(false);
  };

  const Handleclose = () => {
    setPopup(false);
  };
  return (
    <div>
      <section className={Formstyle.formsection}>
        <div className={Formstyle.container}>
          <form onSubmit={handlesubmit} className={Formstyle.formsubmit}>
            {edit ? (
              <h1 className={Formstyle.heading}> Edit the Details</h1>
            ) : (
              <h1 className={Formstyle.heading}>User Registration</h1>
            )}
            <div className={Formstyle.formdisplay}>
              <div className={Formstyle.formgroup}>
                <label>
                  Name <span className={Formstyle.error}>*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={Formstyle.inputstyle}
                />
                {errors.name && (
                  <span className={Formstyle.errormsg}>{errors.name}</span>
                )}
              </div>
              <div className={Formstyle.formgroup}>
                <label>
                  Email <span className={Formstyle.error}>*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={Formstyle.inputstyle}
                />
                {errors.email && (
                  <span className={Formstyle.errormsg}>{errors.email}</span>
                )}
              </div>
              <div className={Formstyle.formgroup}>
                <label>
                  password <span className={Formstyle.error}>*</span>
                </label>
                <div
                  style={{
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={password}
                      onChange={(e) => setpassword(e.target.value)}
                      className={Formstyle.inputstylepassword}
                    />
                    <span
                      onClick={togglepassword}
                      style={{
                        position: "relative",
                        left: "245px",
                        bottom: "30px",
                        padding: "5px",
                      }}
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </span>
                    {errors.password && (
                      <span className={Formstyle.errormsg}>
                        {errors.password}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className={Formstyle.formgroup}>
                <label>
                  Contact <span className={Formstyle.error}>*</span>
                </label>
                <input
                  type="text"
                  name="contact"
                  className={Formstyle.inputstyle}
                  value={contact}
                  onChange={(e) => setContact(Number(e.target.value))}
                  maxLength={10}
                />
                {errors.contact && (
                  <span className={Formstyle.errormsg}>{errors.contact}</span>
                )}
              </div>
              <div className={Formstyle.formgroup}>
                <label>
                  Location <span className={Formstyle.error}>*</span>
                </label>
                <input
                  type="text"
                  name="location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className={Formstyle.inputstyle}
                />
                {errors.location && (
                  <span className={Formstyle.errormsg}>{errors.location}</span>
                )}
              </div>
              <div className={Formstyle.formgroup}>
                <label>
                  Gender <span className={Formstyle.error}>*</span>
                </label>
                <div className={Formstyle.gender}>
                  <label>
                    <input
                      type="Radio"
                      name="gender"
                      value="male"
                      checked={gender === "male"}
                      onChange={(e) => setGender(e.target.value)}
                    />
                    Male
                  </label>
                  <label>
                    <input
                      type="Radio"
                      name="Gender"
                      value="female"
                      checked={gender === "female"}
                      onChange={(e) => setGender(e.target.value)}
                    />
                    Female
                  </label>
                </div>
                {errors.gender && (
                  <span className={Formstyle.errormsg}>{errors.gender}</span>
                )}
              </div>
            </div>
            {edit ? (
              <div className={Formstyle.btn}>
                <button type="submit" onClick={() => handleupdate(updatedItem)}>
                  Update
                </button>
              </div>
            ) : (
              <div className={Formstyle.btn}>
                <button type="submit">Submit</button>
              </div>
            )}
          </form>

          {popup && (
            <>
              <div className={Formstyle.overlay}></div>
              <div className={Formstyle.card}>
                <div className={Formstyle.popup}>
                  <img src={Tick} alt="Tick symbol" />

                  <p>
                    <strong>Registration Successfull!</strong>
                  </p>
                  <div className={Formstyle.popbtn}>
                    <button onClick={handleshow}>Ok</button>
                  </div>
                  <span
                    style={{
                      position: "relative",
                      left: "140px",
                      bottom: "200px",
                    }}
                    onClick={Handleclose}
                  >
                    <IoMdCloseCircle />
                  </span>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
      {table && <Table tabledata={form} edititem={handleedit}></Table>}
    </div>
  );
};

export default Form;
