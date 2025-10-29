import React, { useState } from "react";
import { Layout, Menu, Avatar, Dropdown, Modal } from "antd";
import {
  UserOutlined,
  LogoutOutlined,
  HomeOutlined,
  AppstoreOutlined,
  InfoCircleOutlined,
  PhoneOutlined,
} from "@ant-design/icons";
import useAuthStore from "store/AuthStore";
import { Link } from "react-router-dom";
import { apiPost } from "shared/apiService";

const AppHeader = () => {
  const [logoutModal, setLogoutModal] = useState(false);
  const { removeLoginToken, loginToken } = useAuthStore();

  const menuItems = [
    { key: "home", label: "Home", icon: <HomeOutlined /> },
    { key: "products", label: "Products", icon: <AppstoreOutlined /> },
    { key: "about", label: "About", icon: <InfoCircleOutlined /> },
    { key: "contact", label: "Contact", icon: <PhoneOutlined /> },
  ];

  const dropdownItems = [
    {
      key: "profile",
      label: "Profile",
      icon: <UserOutlined />,
      onClick: () => alert("Go to Profile"),
    },
    {
      key: "logout",
      label: "Logout",
      icon: <LogoutOutlined />,
      onClick: () => setLogoutModal(true),
      danger: true,
    },
  ];

  const handleLogout = async() => {
    try {
      await apiPost("/api/logout")
      removeLoginToken();
      localStorage.removeItem("token");
      setLogoutModal(false);
    } catch (error) {
      console.log(error)
    }
  };
  return (
    <>
    <div style={{
          background: "#fff",
          height: "64px",
          lineHeight: "64px",
        }} className="bg-white shadow-md sticky top-0 z-50 w-full">

      <div
        className="flex items-center justify-between bg-white px-2 sm:px-6 w-full max-w-7xl mx-auto"
        style={{
          background: "#fff",
          height: "64px",
          lineHeight: "64px",
        }}
      >
        {/* ✅ Left: Logo */}
        <div className="text-medium sm:text-xl font-bold text-blue-600">
          GOLDHAN
        </div>

        {/* ✅ Center: Menu */}
        <div className="hidden md:inline-block">
          <div className="hidden md:flex gap-8 text-gray-700 font-medium">
            {menuItems.map(item =>(
            <div key={item.key} className="flex items-center gap-2 cursor-pointer hover:text-blue-600 transition">
              {item.icon} {item.label}
            </div>
            ))}
          </div>
        </div>

        {/* ✅ Right: Avatar Dropdown */}
        {loginToken ? (
          <Dropdown
            menu={{ items: dropdownItems }}
            placement="bottomRight"
            arrow
            trigger={["click"]}
          >
            <Avatar
              size={32}
              className="cursor-pointer bg-blue-500"
              icon={<UserOutlined />}
            />
          </Dropdown>
        ) : (
            <Link to={'/signup'} title="Sign up" className="flex h-10 justify-center items-center bg-blue-600 text-white px-3 rounded-md">Sign up</Link>
        )}
      </div>

      {/* ✅ Logout Confirmation Modal */}
      <Modal
        title="Confirm Logout"
        open={logoutModal}
        onOk={handleLogout}
        onCancel={() => setLogoutModal(false)}
        okText="Logout"
        cancelText="Cancel"
        okButtonProps={{ danger: true }}
      >
        <p>Are you sure you want to log out?</p>
      </Modal>

    </div>
    </>
  );
};

export default AppHeader;
