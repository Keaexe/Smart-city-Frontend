import { useEffect, useState } from "react";
import { Link } from "react-router";
// Docs : https://ant.design/components/
import { Flex, Space, Table, Avatar, Button, Input, theme as antdTheme } from "antd";

import { axiosBasedAPI as api } from "../api/client";
import DeleteUserButton from "./users/DeleteUserButton";


export const roleToColorMap = {
  admin: "darkgreen",
  moderator: "darkblue",
  user: "inherit",
};

const Users = () => {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [total, setTotal] = useState(0);
  const [refresh, setRefresh] = useState(false);
  const [searchedName, setSearchedName] = useState("");

  useEffect(() => {
    // Docs : https://axios.rest/fr/pages/advanced/cancellation.html
    // https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal
    const controller = new AbortController();
    const { signal } = controller;

    api
      .get("/user", {
        params: {
          page,
          limit,
          searchedName,
        },
        signal,
      })
      .then((response) => {
        if (signal.aborted) return;

        const { data, pagination } = response.data;

        setUsers(data);
        setPage(pagination.page);
        setLimit(pagination.limit);
        setTotal(pagination.total);
      })
      .catch((error) => {
        if (signal.aborted) return;

        console.error(error);
      })
      .finally(() => {
        if (!signal.aborted) {
          console.log("Request completed");
        }
      });

    return () => controller.abort();
  }, [page, limit, refresh, searchedName]);

  const onSearch = (value) => {
    setSearchedName(value.trim());
    setPage(1);
  };

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "Profile Picture",
      dataIndex: "profile_picture_path",
      key: "profile_picture",
      render: (text, record) =>
        text ? <Avatar src={text} /> : <Avatar>{record.name}</Avatar>,
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Score",
      dataIndex: "score",
      key: "score",
    },
    {
      title: "Role",
      key: "role",
      dataIndex: "role",
      render: (text) => (
        <span style={{ color: roleToColorMap[text] }}>{text}</span>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space size="medium">
          <Link to={"/user/" + record.id}>
            <Button>See/Modify</Button>
          </Link>
          <DeleteUserButton
            userId={record.id}
            userName={record.name}
            onSuccess={() => setRefresh(current => !current)}
          />
        </Space>
      ),
    },
  ];

  return (
    <Flex vertical>
      <Flex gap="2rem" style={{padding:"1rem"}}>
        <h1>Users</h1>
        <Input.Search
          onSearch={onSearch}
          placeholder="Search through usernames"
          variant="filled"
        />
        <Link to={"/user/new"}>
          <Button variant="solid">
            New
          </Button>
        </Link>
      </Flex>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={users}
        pagination={{
          onChange: (pageNumber, pageSize) => {
            setPage(pageNumber);
            setLimit(pageSize);
          },
          showQuickJumper: true,
          showSizeChanger: true,
          align: "center",
          current: page,
          pageSize: limit,
          total,
          showTotal: (total, range) =>
            `${range[0]}-${range[1]} of ${total} users`,
        }}
      />
    </Flex>
  );
};

export default Users;
