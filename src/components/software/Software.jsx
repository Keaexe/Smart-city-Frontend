import { Alert, Flex, Listy, Popconfirm, Input, Spin, Button, notification, Select, Checkbox } from 'antd';
import { API_PATH } from '../../constants';
import { useNavigate } from 'react-router';
import { useEffect, useRef, useState } from 'react';
import { fetchWithAuth } from '../../context/Auth';

export default function Software() {
  const [software, setSoftware] = useState(null);
  const filters = useRef({});
  const [error, setError] = useState(null);
  const page = useRef(1);
  const navigate = useNavigate();
  const [notifAPI, antdContextHolder] = notification.useNotification();
  useEffect(() => {fetchSoftware()}, []);

  // builds the params query string
  function toQuery(params) {
    const query = new URLSearchParams(
      Object.entries(params).filter(([, value]) => value !== undefined && value !== "")
    ).toString();
    return query ? "?" + query : "";
  }

  function search(changes) {
    filters.current = { ...filters.current, ...changes };
    page.current = 1;
    fetchSoftware(filters.current);
  }

  async function fetchSoftware(params = {}) {
    try {
      const res = (await fetchWithAuth(API_PATH + "/software/search" + toQuery(params)));
      if (res.status === 404) { // no software for the search
        setSoftware([]);
        setError(null);
        return;
      }
      if (!res.ok) {
        throw Error(res.status + " " + res.statusText)
      }
      setSoftware(await res.json());
      setError(null);
    } catch (e) {
      setError(e);
    }
  }

  async function loadMore() {
    try {
      const res = await fetchWithAuth(API_PATH + "/software/search" + toQuery({ ...filters.current, page: page.current + 1 }));
      if (res.status === 404) {
        notifAPI.info({ title: "No more software to load" });
        return;
      }
      if (!res.ok) {
        throw Error(res.status + " " + res.statusText);
      }
      const next = await res.json();
      setSoftware(list => [...list, ...next]);
      page.current++;
    } catch (e) {
      notifAPI.error({
        title: "Could not load more software",
        description: e instanceof TypeError
          ? "The connection with the server failed, check your internet"
          : e.message
      });
    }
  }

  // the search returns drafts: delete the whole software, or only the draft when drafts are shown
  async function deleteSoftware(item) {
    try {
      const url = filters.current.only_current === "false" ? "/software/draft/" + item.id : "/software/" + item.software;
      const res = await fetchWithAuth(API_PATH + url, { method: "delete" });
      if (res.ok) {
        setSoftware(list => list.filter(e => e.id !== item.id));
      } else {
        notifAPI.error({
          title: "Could not delete software",
          description: res.status + " " + res.statusText
        })
      }
    } catch {
      notifAPI.error({
        title: "Could not delete software",
        description: "The connection with the server failed, check your internet"
      })
    }
  }

  if (error && !software) {
    return <Alert type="error" showIcon title="Could not fetch software" description={error.message} />
  }
  if (!software) {
    return <Spin />;
  }

  return (
    <>
      {antdContextHolder}
      <h1>Software</h1>
      <br />
      <Flex justify="space-between">
      <Flex gap="small" align="center">
      <Input.Search
        placeholder="Search a software"
        onSearch={(value) => search({ name: value })}
        style={{ width: 200 }}
      />
      <Select
        prefix="Filter by :"
        defaultValue=""
        onChange={(value) => search({ open: value })}
        options={[
          { value: "", label: "Everything" },
          { value: "true", label: "Open" },
          { value: "false", label: "Proprietary" },
        ]}
        style={{ width: 200 }}
      />
      <Checkbox onChange={(e) => search({ only_current: e.target.checked ? "false" : undefined })}>
        Show draft and old software
      </Checkbox>
      </Flex>
      <Button type="primary" onClick={() => navigate("new", {relative: "path"})}>Add software</Button>
      </Flex>
      <br />
      {error && <Alert type="error" showIcon title="Could not fetch software" description={error.message} />}
      <div className="software-row software-header">
        <span>ID</span>
        <span>Name</span>
        <span>Description</span>
        <span>Actions</span>
      </div>
      <Listy
        virtual
        items={software}
        height={400}
        rowKey="id"
        itemRender={item => (
          <div className="software-row">
            <span>{item.software ?? "new draft"}</span>
            <span>{item.name}</span>
            <span>{item.short_description}</span>
            <span>
              <Flex gap="small" wrap>
              <Button disabled={item.software === null} onClick={() => navigate(item.software.toString(), {relative: "path"})}>See/Modify</Button>

              <Popconfirm
                title="Delete"
                description="Are you sure to delete this software?"
                onConfirm={() => { deleteSoftware(item) }}
                okText="Yes"
                cancelText="No"
              >
                <Button danger>Delete</Button>
              </Popconfirm>
              </Flex>
            </span>
          </div>
        )}
        />
      <br />
      <Button onClick={loadMore}>Load more</Button>
    </>
  );
}
