import React, { useEffect, useState } from "react";
import Tablestyle from "./Table.module.scss";
import view from "./../assests/view.png";
import edit from "./../assests/editing.png";
import deleting from "./../assests/delete.png";
import forward from "./../assests/fast-forward.png";
import backward from "./../assests/backward.png";
import { IoMdCloseCircle } from "react-icons/io";

const Table = ({ tabledata = [], edititem }) => {
  const [tabledataitem, settabledataitem] = useState("");
  const [viewdata, setViewdata] = useState(null);

  useEffect(() => {
    settabledataitem(tabledata);
  }, [tabledata]);
  const [deleteitem, setDeleteitem] = useState(false);

  const [currentpage, setCurrentpage] = useState(1);
  const pagerecord = 10;

  const lastitemindex = currentpage * pagerecord;
  const firstitemindex = lastitemindex - pagerecord;
  const currentpagesrecord = tabledataitem.slice(firstitemindex, lastitemindex);

  const totalpage = Math.ceil(tabledataitem.length / pagerecord);

  const handledelete = (item) => {
    setDeleteitem(!deleteitem);
  };

  const handledeletepop = (id) => {
    settabledataitem((currval) => currval.filter((item) => item.id !== id));
  };

  console.log(tabledataitem);

  const handleDeletecancel = () => {
    setDeleteitem(false);
  };
  const handlevietabledata = (item) => {
    setViewdata(item);
  };

  const handlecloseicon = () => {
    setViewdata(null);
  };

  return (
    <div className={Tablestyle.wrapper}>
      <section className={Tablestyle.tablesection}>
        <div className={Tablestyle.container}>
          <table>
            <thead className={Tablestyle.tablehead}>
              <tr>
                <th>S.no</th>
                <th>Name</th>
                <th>Email</th>
                <th>Password</th>
                <th>Contact</th>
                <th>Location</th>
                <th>Gender</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {tabledataitem.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ textAlign: "center" }}>
                    No Data is available
                  </td>
                </tr>
              ) : (
                <>
                  {currentpagesrecord.map((item, index) => {
                    return (
                      <tr key={index}>
                        <td style={{ textAlign: "center" }}>{index + 1}</td>
                        <td>{item.name}</td>
                        <td>{item.email}</td>
                        <td>{item.password}</td>
                        <td>{item.contact}</td>
                        <td>{item.location}</td>
                        <td>{item.gender}</td>
                        <td>
                          <div className={Tablestyle.tablebtn}>
                            <img
                              src={view}
                              alt=""
                              className={Tablestyle.actionimg}
                              onClick={() => handlevietabledata(item)}
                            />
                            <img
                              src={edit}
                              alt=""
                              className={Tablestyle.actionimg}
                              onClick={() => edititem(item)}
                            />
                            <img
                              src={deleting}
                              alt=""
                              className={Tablestyle.actionimg}
                              onClick={() => handledelete()}
                            />
                          </div>
                        </td>
                        {deleteitem && (
                          <div className={Tablestyle.tablepopup}>
                            <div className={Tablestyle.deletepopup}>
                              <div className={Tablestyle.deletepopstyle}>
                                <p style={{ marginTop: "5px" }}>
                                  Are you sure you want to delete this item?
                                </p>
                                <div className={Tablestyle.deletepopupbutton}>
                                  <button onClick={handleDeletecancel}>
                                    Cancel
                                  </button>
                                  <button
                                    style={{ backgroundColor: "red" }}
                                    onClick={() => handledeletepop(item.id)}
                                  >
                                    Delete
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </tr>
                    );
                  })}
                </>
              )}
            </tbody>
          </table>

          {viewdata ? (
            <>
              <div className={Tablestyle.tableviewstyle}>
                <div className={Tablestyle.tableviewsingleitem}>
                  <div
                    style={{
                      position: "relative",
                      left: "820px",
                      bottom: "20px",
                      height: "30px",
                      width: "20px",
                    }}
                  >
                    <span onClick={handlecloseicon}>
                      <IoMdCloseCircle />
                    </span>
                  </div>
                  <table>
                    <tr style={{ backgroundColor: "lightgreen" }}>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Password</th>
                      <th>Contact</th>
                      <th>Location</th>
                      <th>Gender</th>
                    </tr>
                    <tbody>
                      <tr>
                        <td>{viewdata.name}</td>
                        <td>{viewdata.email}</td>
                        <td>{viewdata.password}</td>
                        <td>{viewdata.contact}</td>
                        <td>{viewdata.location}</td>
                        <td>{viewdata.gender}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : (
            ""
          )}
          <div>
            {tabledataitem.length ? (
              <div className={Tablestyle.pagestyle}>
                {totalpage > 0 &&
                  [...Array(totalpage)].map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentpage(i + 1)}
                      style={{
                        fontSize: "16px",
                        height: "30px",
                        border: "none",
                        backgroundColor: "white",
                      }}
                    >
                      {i + 1}
                    </button>
                  ))}

                <button
                  style={{
                    border: "none",
                    backgroundColor: "white",
                    marginTop: "7px",
                  }}
                  onClick={() =>
                    setCurrentpage((prevval) => Math.max(prevval - 1, 1))
                  }
                >
                  <img
                    src={backward}
                    alt=""
                    style={{
                      height: "20px",
                      width: "20px",
                      border: "none",
                      backgroundColor: "white",
                    }}
                  />
                </button>
                <button
                  style={{
                    border: "none",
                    backgroundColor: "white",
                    marginTop: "7px",
                  }}
                  onClick={() =>
                    setCurrentpage((prevval) =>
                      Math.min(prevval + 1, totalpage)
                    )
                  }
                >
                  <img
                    src={forward}
                    alt=""
                    style={{
                      height: "20px",
                      width: "20px",
                    }}
                  />
                </button>
              </div>
            ) : (
              ""
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Table;
