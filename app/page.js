'use client'
import { useState } from "react";
import { Button, Modal, Tabs, Collapse, message, Card } from "antd";

export default function QuizAdvanced() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();

  const handleOpen = () => setIsModalOpen(true);
  const handleClose = () => {
    setIsModalOpen(false);
    messageApi.success("Modal closed successfully!");
  };

  const tabItems = [
    {
      key: "1",
      label: "Details",
      children: (
        <div style={{ padding: "10px", color: "#475569" }}>
          <p> kosong</p>
        </div>
      ),
    },
    {
      key: "2",
      label: "More Info",
      children: (
        <div style={{ padding: "10px", color: "#475569" }}>
          <p>kosong</p>
        </div>
      ),
    },
  ];

  const collapseItems = [
    {
      key: "1",
      label: <span style={{ color: "#2563eb", fontWeight: 500 }}>tabel 1</span>,
      children: (
        <div style={{ backgroundColor: "#e0f2fe", padding: "10px", borderRadius: 8 }}>
          <p style={{ color: "#334155" }}>isinya kosong tabel 1</p>
        </div>
      ),
    },
    {
      key: "2",
      label: <span style={{ color: "#2563eb", fontWeight: 500 }}>tabel 2</span>,
      children: (
        <div style={{ backgroundColor: "#fef3c7", padding: "10px", borderRadius: 8 }}>
          <p style={{ color: "#374151" }}>isinya kosong tabel 2</p>
        </div>
      ),
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e0f7fa 0%, #e0e7ff 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 40,
      }}
    >
      {contextHolder}
      <Card
        style={{
          width: 450,
          padding: 20,
          borderRadius: 20,
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          backgroundColor: "#ffffffb0",
          backdropFilter: "blur(6px)",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#1d4ed8", marginBottom: 20 }}>Quiz Advanced Page</h2>

        <Button
          type="primary"
          size="large"
          onClick={handleOpen}
          style={{
            backgroundColor: "#6366f1",
            borderColor: "#6366f1",
            borderRadius: 8,
            fontWeight: 500,
          }}
        >
          Show Info
        </Button>

        <Modal
          title={<span style={{ color: "#4338ca" }}>Information Modal</span>}
          open={isModalOpen}
          onOk={handleClose}
          onCancel={handleClose}
          okText="Close"
          cancelButtonProps={{ style: { display: "none" } }}
          styles={{
            body: { backgroundColor: "#f9fafb", borderRadius: 12 },
          }}
        >
          <Tabs defaultActiveKey="1" items={tabItems} />
        </Modal>

        <div style={{ marginTop: 25, textAlign: "left" }}>
          <Collapse
            bordered={false}
            items={collapseItems}
            style={{
              backgroundColor: "#f8fafc",
              borderRadius: 12,
              boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
            }}
          />
        </div>
      </Card>
    </div>
  );
}
