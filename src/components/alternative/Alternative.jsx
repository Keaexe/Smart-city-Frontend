import { Flex, Listy, Popconfirm, Input, Spin, Button, Checkbox, notification } from 'antd';
import { API_PATH } from '../../constants';
import { useNavigate } from 'react-router';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { fetchWithAuth } from '../../context/Auth';
// traduction ajouter

const CLOSED = "software_alternative_closed_softTosoftware";
const OPEN = "software_alternative_alternativeTosoftware";

export default function Alternative() {
    const [alternatives, setAlternatives] = useState(null);
    const searchName = useRef("");
    const [error, setError] = useState(null);
    const page = useRef(1);
    const navigate = useNavigate();
    const { t } = useTranslation();
    const [notifAPI, antdContextHolder] = notification.useNotification();
    useEffect(() => { fetchAlternatives() }, []);


    function toQuery(params) {
        const query = new URLSearchParams(
            Object.entries(params).filter(([, value]) => value !== undefined && value !== "")
        ).toString();
        return query ? "?" + query : "";
    }

    function search(name) {
        searchName.current = name.trim();
        page.current = 1;
        fetchAlternatives({ name: searchName.current });
    }

    async function fetchAlternatives(params = {}) {
        try {
            const res = await fetchWithAuth(API_PATH + "/alternative" + toQuery(params));
            if (res.status === 404) {
                setAlternatives([]);
                return;
            }
            if (!res.ok) {
                throw Error(res.status + " " + res.statusText);
            }
            setAlternatives(await res.json());
        } catch (e) {
            setError(e);
        }
    }

    async function loadMore() {
        try {
            const res = await fetchWithAuth(API_PATH + "/alternative" + toQuery({ name: searchName.current,page: page.current + 1 }));
            if (res.status === 404) {
                notifAPI.info({ title: t("alternative.noMore") });
                return;
            }
            if (!res.ok) {
                throw Error(res.status + " " + res.statusText);
            }
            const next = await res.json();
            setAlternatives(list => [...list, ...next]);
            page.current++;
        } catch (e) {
            notifAPI.error({
                title: t("alternative.loadError"),
                description: e instanceof TypeError
                    ? t("common.connectionError")
                    : e.message
            });
        }
    }

    async function deleteAlternative(id) {
        try {
            const res = await fetchWithAuth(API_PATH + "/alternative/" + id, { method: "delete" });
            if (res.ok) {
                setAlternatives(list => list.filter(e => e.id !== id));
            } else {
                notifAPI.error({
                    title: t("alternative.deleteError"),
                    description: (await res.text()) || res.status + " " + res.statusText
                });
            }
        } catch {
            notifAPI.error({
                title: t("alternative.deleteError"),
                description: t("common.connectionError")
            });
        }
    }

    if (error) {
        return <p style={{ color: "red" }}> {t("alternative.fetchError")}<br />{error.message} </p>
    }
    if (!alternatives) {
        return <Spin />;
    }

    return (
        <>
            {antdContextHolder}
            <h1>{t("alternative.title")}</h1>
            <br />
            <Flex justify="space-between">
                <Flex gap="small" align="center">
                    <Input.Search
                        placeholder={t("alternative.search")}
                        onSearch={(value) => search({ name: value })}
                        style={{ width: 200 }}
                    />
                    <Checkbox onChange={(e) => search({ only_current: e.target.checked ? "false" : undefined })}>
                        {t("alternative.showDraft")}
                    </Checkbox>
                </Flex>
                <Button type="primary" onClick={() => navigate("new", { relative: "path" })}>{t("alternative.add")}</Button>
            </Flex>
            <br />
            <div className="alternative-row alternative-header">
                <span>{t("common.id")}</span>
                <span>{t("alternative.proprietary")}</span>
                <span>{t("alternative.openSource")}</span>
                <span>{t("common.actions")}</span>
            </div>
            <Listy
                virtual
                items={alternatives}
                height={400}
                rowKey="id"
                itemRender={item => (
                    <div className="alternative-row">
                        <span>{item.id}</span>
                        <span>
              {item[CLOSED].name}
                            {!item[CLOSED].is_current && " " + t("alternative.draft")}
            </span>
                        <span>
              {item[OPEN].name}
                            {!item[OPEN].is_current && " " + t("alternative.draft")}
            </span>
                        <span>
              <Flex gap="small" wrap>
                <Button onClick={() => navigate(item.id.toString(), { relative: "path" })}>{t("common.seeModify")}</Button>

                <Popconfirm
                    title={t("common.delete")}
                    description={t("alternative.deleteConfirm")}
                    onConfirm={() => { deleteAlternative(item.id) }}
                    okText={t("common.yes")}
                    cancelText={t("common.no")}
                >
                  <Button danger>{t("common.delete")}</Button>
                </Popconfirm>
              </Flex>
            </span>
                    </div>
                )}
            />
            <br />
            <Button onClick={loadMore}>{t("common.loadMore")}</Button>
        </>
    );
}
