//AI-assisted code review and correction.

import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Alert, Flex, Space, Table, Button, Input, Rate } from "antd";
import { axiosBasedAPI as api } from "../../api/client";
import DeleteReviewButton from "./DeleteReviewButton";

const Review = () => {
  const [reviews, setReviews] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [total, setTotal] = useState(0);
  const [refresh, setRefresh] = useState(false);
  const [searchedName, setSearchedName] = useState("");
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    // AbortController : si une nouvelle requête part, l'ancienne est annulée
    const controller = new AbortController();
    const { signal } = controller;

    setLoading(true);

    api
      .get("/review", {
        params: {
          page,
          limit,
          searchedName: searchedName || undefined, // recherche par nom de logiciel
        },
        signal,
      })
      .then((response) => {
        if (signal.aborted) return;

        const { data, pagination } = response.data;

        setReviews(data);
        setTotal(pagination.total);
        setServerError("");
      })
      .catch((error) => {
        if (signal.aborted) return;

        setServerError(
          !error.response
            ? "Unable to reach the server."
            : error.response.status === 403
              ? "You do not have permission to see the reviews."
              : "Could not fetch reviews (" + error.response.status + ").",
        );
      })
      .finally(() => {
        if (!signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [page, limit, refresh, searchedName]);

  const onSearch = (value) => {
    setSearchedName(value.trim());
    setPage(1); // on repart de la première page pour une nouvelle recherche
  };

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "Software",
      key: "software",
      render: (_, record) => record.software_review_softwareTosoftware.name,
    },
    {
      title: "Author",
      key: "author",
      render: (_, record) => record.user_review_userTouser.name,
    },
    {
      title: "Stars",
      dataIndex: "stars_count",
      key: "stars_count",
      render: (value) => <Rate allowHalf disabled value={value} />,
    },
    {
      title: "Comment",
      dataIndex: "comment",
      key: "comment",
    },
    {
      title: "Reports",
      dataIndex: "report_count",
      key: "report_count",
      render: (value) => (
        <span style={{ color: value > 0 ? "red" : "inherit" }}>{value ?? 0}</span>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space size="medium">
          <Link to={"/review/" + record.id}>
            <Button>See/Modify</Button>
          </Link>
          <DeleteReviewButton
            reviewId={record.id}
            softwareName={record.software_review_softwareTosoftware.name}
            onSuccess={() => setRefresh((current) => !current)}
          />
        </Space>
      ),
    },
  ];

  return (
    <Flex vertical>
      <Flex gap="2rem" style={{ padding: "1rem" }}>
        <h1>Reviews</h1>
        <Input.Search
          onSearch={onSearch}
          placeholder="Search through software names"
          variant="filled"
          loading={loading}
        />
        <Link to={"/review/new"}>
          <Button variant="solid">New</Button>
        </Link>
      </Flex>

      {serverError && <Alert type="error" showIcon description={serverError} />}

      <Table
        rowKey="id"
        columns={columns}
        dataSource={reviews}
        loading={loading}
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
            `${range[0]}-${range[1]} of ${total} reviews`,
        }}
      />
    </Flex>
  );
};

export default Review;
