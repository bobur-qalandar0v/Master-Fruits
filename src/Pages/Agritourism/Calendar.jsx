import React from "react";
import { Calendar, Badge, Button } from "antd";
import dayjs from "dayjs";
import "antd/dist/reset.css";

const events = {
  "2025-09-08": [{ type: "success", content: "Holiday" }],
  "2025-09-11": [{ type: "warning", content: "Harvest Season" }],
  "2025-09-17": [{ type: "warning", content: "Harvest Season" }],
  "2025-09-24": [{ type: "success", content: "Holiday" }],
  "2025-09-30": [{ type: "default", content: "Olive Harvest Retreat" }],
};

function MyCalendar() {
  const dateCellRender = (value) => {
    const dateKey = value.format("YYYY-MM-DD");
    const listData = events[dateKey] || [];
    return (
      <ul className="events">
        {listData.map((item, index) => (
          <li key={index}>
            <Badge status={item.type} text={item.content} />
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div style={{ margin: "100px 0 " }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "20px",
        }}
      >
        <div>
          <Button>{"<"}</Button>
          <span style={{ margin: "0 15px", fontSize: "16px" }}>
            September 2025
          </span>
          <Button>{">"}</Button>
          <Button style={{ marginLeft: "15px" }}>This Month</Button>
        </div>
        <Button type="default">Contact Us</Button>
      </div>
      <Calendar dateCellRender={dateCellRender} />
    </div>
  );
}

export default MyCalendar;
