import { Flex, Listy, Popconfirm, Input, Spin, Button, notification } from 'antd';
import { API_PATH } from '../constants';
import { useNavigate } from 'react-router';
import { useEffect, useState } from 'react';

export default function Software() {
  const [software, setSoftware] = useState(null);
  const [query, setQuery] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [notifAPI, antdContextHolder] = notification.useNotification();
  useEffect(() => {fetchAll()}, []);

  async function fetchAll() {
    try {
      const res = await fetch(API_PATH + "/software/all");
      if (!res.ok) {
        throw Error(res.status + " " + res.statusText)
      }
      setSoftware(await res.json());
      // setSoftware([
      //   {
      //     id: 1,
      //     name: "Word",
      //     short_description: "ça écrit, mais ça passe son temps à replacer des images"
      //   },
      //   {
      //     id: 2,
      //     name: "Chrome",
      //     short_description: "Combien de giga de RAM tu veux Chrome ? Chrome : \"oui\""
      //   }
      // ]);
    } catch (e) {
      setError(e);
    }
  }

  async function deleteSoftware(id) {
    try {
      const res = await fetch(API_PATH + "/software/" + id, { method: "delete" });
      if (res.ok) {
        setSoftware(list => list.filter(e => e.id !== id));
      }
      // else error notification with antd
      else {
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

  const items = software.filter(e =>
    e.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      {antdContextHolder}
      <h1>Software</h1>
      <br />
      <Input.Search placeholder="Search a software by name" onSearch={setQuery} style={{ width: 200 }} />
      <br />
      <div className="software-row software-header">
        <span>ID</span>
        <span>Name</span>
        <span>Description</span>
        <span>Actions</span>
      </div>
      <Listy
        virtual
        items={items}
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
    </>
  );
}
