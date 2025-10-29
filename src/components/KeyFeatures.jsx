import React from "react";
import { Row, Col, Card, Typography } from "antd";
import {
  AppstoreOutlined,
  BarChartOutlined,
  TeamOutlined,
  DatabaseOutlined,
} from "@ant-design/icons";

const { Title, Paragraph } = Typography;

const featuresData = [
  {
    icon: <DatabaseOutlined style={{ fontSize: 36, color: "#1890ff" }} />,
    title: "Smart Inventory Tracking",
    description:
      "Easily manage your stock levels, product details, and movements in real time with an intelligent dashboard.",
  },
  {
    icon: <TeamOutlined style={{ fontSize: 36, color: "#52c41a" }} />,
    title: "Branch & Warehouse Management",
    description:
      "Handle multiple branches and warehouses effortlessly, keeping your data centralized and synchronized.",
  },
  {
    icon: <AppstoreOutlined style={{ fontSize: 36, color: "#faad14" }} />,
    title: "Category & Product Control",
    description:
      "Organize and update your categories, products, brands, and attributes seamlessly with just a few clicks.",
  },
  {
    icon: <BarChartOutlined style={{ fontSize: 36, color: "#722ed1" }} />,
    title: "Analytics & Insights",
    description:
      "Gain valuable insights into your business performance with clear reports and analytics dashboards.",
  },
];

const KeyFeatures = () => {
  return (
    <div
      style={{
        background: "#fff",
        padding: "60px 20px",
        textAlign: "center",
      }}
    >
      <Title level={2} style={{ marginBottom: 20 }}>
        Key Features of <span style={{ color: "#1890ff" }}>Goldhan</span>
      </Title>
      <Paragraph style={{ maxWidth: 600, margin: "0 auto 40px" }}>
        Manage your inventory, branches, and analytics with smart tools designed
        to simplify your business operations.
      </Paragraph>

      <Row gutter={[24, 24]} justify="center">
        {featuresData.map((feature, index) => (
          <Col
            key={index}
            xs={24}
            sm={12}
            md={12}
            lg={6}
            style={{ display: "flex", justifyContent: "center" }}
          >
            <Card
              hoverable
              style={{
                width: 280,
                borderRadius: 12,
                boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
                transition: "transform 0.3s",
              }}
              styles={{
                body: {
                  padding: "30px 20px",
                },
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "translateY(-5px)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "translateY(0)")
              }
            >
              <div style={{ marginBottom: 16 }}>{feature.icon}</div>
              <Title level={4}>{feature.title}</Title>
              <Paragraph type="secondary">{feature.description}</Paragraph>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default KeyFeatures;
