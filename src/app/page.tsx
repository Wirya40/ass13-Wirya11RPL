"use client";
import React from "react";
import { Table } from "antd";

const TablePagination: React.FC = () => {
  // Define columns
  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Class",
      dataIndex: "class",
      key: "class",
    },
    {
      title: "Score",
      dataIndex: "score",
      key: "score",
    },
  ];

  // Define dataSource with at least 10 students
  const dataSource = [
    { key: 1, name: "Alice", class: "10A", score: 85 },
    { key: 2, name: "Bob", class: "10B", score: 90 },
    { key: 3, name: "Charlie", class: "10C", score: 78 },
    { key: 4, name: "David", class: "10A", score: 88 },
    { key: 5, name: "Eva", class: "10B", score: 92 },
    { key: 6, name: "Frank", class: "10C", score: 74 },
    { key: 7, name: "Grace", class: "10A", score: 80 },
    { key: 8, name: "Hannah", class: "10B", score: 95 },
    { key: 9, name: "Ian", class: "10C", score: 76 },
    { key: 10, name: "Jack", class: "10A", score: 89 },
    { key: 11, name: "Kara", class: "10B", score: 91 },
  ];

  return (
    <div style={{ padding: 20 }}>
      <h2>Nilai Raport Murid</h2>
      <Table
        columns={columns}
        dataSource={dataSource}
        pagination={{ pageSize: 5 }}
        bordered
      />
    </div>
  );
};

export default TablePagination;
