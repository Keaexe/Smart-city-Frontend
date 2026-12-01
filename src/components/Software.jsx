import { Flex, Listy, Popconfirm, Input, Spin, Button } from 'antd';
import { API_PATH, TABS } from '../constants';
import { Link, useNavigate } from 'react-router';
import { useEffect, useState } from 'react';

export default function Software() {
  const [software, setSoftware] = useState(null);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {fetchAll()}, []);

  async function fetchAll() {
    // const res = await fetch(API_PATH + "/software/all");
    // setSoftware(await res.json());
    setSoftware([
      {
        id: 1,
        name: "suu",
        short_description: "lqfskjdqm"
      }
    ]);
  }

  function deleteSoftware(id) {
    // make the call
    // if call is ok
    setSoftware(list => list.filter(e => e.id !== id));
    // else error notification with antd
  }

  if (!software) {
    return <Spin />;
  }

  const items = software.filter(e =>
    e.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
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
              <Button onClick={() => navigate(TABS[0].path + "/" + item.id)}>See/Modify</Button>

              <Popconfirm
                title="Delete"
                description="Are you sure to delete this software?"
                onConfirm={() => deleteSoftware(item.id)}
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
