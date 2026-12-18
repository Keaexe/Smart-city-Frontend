import { useEffect, useState } from "react";
import { Link } from "react-router";
// Docs : https://ant.design/components/
import { Flex, Space, Table, Avatar, Button, Input } from "antd";

import { axiosBasedAPI as api } from "../api/client";
import { API_PATH, ROLE_COLORS } from "../constants";

const History = () => {
  const [history, setHistory] = useState([]);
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
      .get("/user/history", {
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

        setHistory(data.history);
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
      title: "Timestamp",
      dataIndex: "timestamp",
      key: "timestamp",
      render: (_, record) => {
        let date = new Date(record.timestamp).toLocaleString("fr-BE")

        return (
            <>
            {date}
            </>
        )
      }
    },
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
    },

    {
      title: "User",
      dataIndex: "user_history_userTouser",
      key: "user_history_userTouser",
      render: (_, record) => {
        let user = record.user_history_userTouser;
        return (
            <Link to={"/user/" + user.id}>            
                <Flex align="center">

                    <Avatar src={user.profile_picture_path}/>
                
                    <Flex vertical>
                        <span>{user.name}</span>
                        <span style={{ color: ROLE_COLORS[user.role] }}>{user.role}</span>
                    </Flex>
                </Flex>
            </Link>
        )
      },
    },
    {
      title: "Software viewed",
      dataIndex: "software_history_softwareTosoftware",
      key: "software_history_softwareTosoftware",
      render: (_, record) => {
        let software = record.software_history_softwareTosoftware;
        return (
            <>
            <Link to={"/software/" + software.id}>            
                <Flex align="center">
                    <Avatar src={software.logo}/>
                
                    <span>{software.draft.name}</span>
                </Flex>
            </Link>
            </>
        )
      },
    },
    {
      title: "User role",
      key: "role",
      dataIndex: "role",
      render: (_, record) => {
        let user = record.user_history_userTouser;
        return (
            <span style={{ color: ROLE_COLORS[user.role] }}>{user.role}</span>
        )
    },
    },
  ];

  return (
    <Flex vertical>
      <Flex gap="2rem" style={{padding:"1rem"}}>
        <h1>History</h1>
        <Input.Search
          onSearch={onSearch}
          placeholder="Search through usernames"
          variant="filled"
        />
      </Flex>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={history}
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
            `${range[0]}-${range[1]} of ${total} history`,
        }}
      />
    </Flex>
  );
};

export default History;
