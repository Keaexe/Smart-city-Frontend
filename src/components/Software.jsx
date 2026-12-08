import { Flex, Listy, Popconfirm, Input, Spin, Button, notification } from 'antd';
import { API_PATH } from '../constants';
import { useNavigate } from 'react-router';
import { useEffect, useState } from 'react';

export default function Software() {
  const [software, setSoftware] = useState(null);
  const [query, setQuery] = useState("");
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const navigate = useNavigate();
  const [notifAPI, antdContextHolder] = notification.useNotification();
  useEffect(() => {fetchSoftware()}, []);

  async function fetchSoftware(name) {
    try {
      const res = await fetch(API_PATH + "/software/search"
        + (name ? "?name=" + encodeURIComponent(name) : ""));
      if (res.status === 404) { // no software for the search
        setSoftware([]);
        return;
      }
      if (!res.ok) {
        throw Error(res.status + " " + res.statusText)
      }
      setSoftware(await res.json());
    } catch (e) {
      setError(e);
    }
  }

  async function loadMore() {
    try {
      const res = await fetch(API_PATH + "/software/search?page=" + (page + 1)
        + (query ? "&name=" + encodeURIComponent(query) : ""));
      if (res.status === 404) {
        notifAPI.info({ title: "No more software to load" });
        return;
      }
      if (!res.ok) {
        throw Error(res.status + " " + res.statusText);
      }
      const next = await res.json();
      setSoftware(list => [...list, ...next]);
      setPage(page + 1);
    } catch (e) {
      notifAPI.error({
        title: "Could not load more software",
        description: e instanceof TypeError
          ? "The connection with the server failed, check your internet"
          : e.message
      });
    }
  }

  async function deleteSoftware(id) {
    try {
      const res = await fetch(API_PATH + "/software/" + id, { method: "delete" });
      if (res.ok) {
        setSoftware(list => list.filter(e => e.id !== id));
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

  if (error) {
    return <p style={{color: "red"}}> Could not fetch software:<br/>{ error.message } </p>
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
      <Input.Search
        placeholder="Search a software"
        onChange={(e) => {
          setQuery(e.target.value);
          setPage(1);
          fetchSoftware(e.target.value);
        }}
        style={{ width: 200 }}
      />
      <Button type="primary" onClick={() => navigate("new", {relative: "path"})}>Add software</Button>
      </Flex>
      <br />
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
            <span>{item.id}</span>
            <span>{item.name}</span>
            <span>{item.short_description}</span>
            <span>
              <Flex gap="small" wrap>
              <Button onClick={() => navigate(item.id.toString(), {relative: "path"})}>See/Modify</Button>

              <Popconfirm
                title="Delete"
                description="Are you sure to delete this software?"
                onConfirm={() => { deleteSoftware(item.id) }}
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
