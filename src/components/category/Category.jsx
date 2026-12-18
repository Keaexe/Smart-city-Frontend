import { Flex, Listy, Popconfirm, Input, Spin, Button, notification } from 'antd';
import { API_PATH } from '../../constants.js';
import { useNavigate } from 'react-router';
import { useEffect, useRef, useState } from 'react';
import { fetchWithAuth } from '../../context/Auth.js';
import { useTranslation } from 'react-i18next';
//traduction ajouter
export default function Category() {
    const [categories, setCategories] = useState(null);// depart valeur null car category pas encore recuperer
  const searchName = useRef(""); // conserve le texte recherché
    const [error, setError] = useState(null); // contient et permet enregistrer l 'erreur si pas alors null
    const page = useRef(1); // conserve le num de la page actuellement chargée. 1 pour 10 chargee
    const navigate = useNavigate(); // permet navigation sans recharger tout
    const { t } = useTranslation(); // les textes de l'interface, en anglais ou en français
    const [notifAPI, antdContextHolder] = notification.useNotification();//utilise les notification de Ant design
    //notifAPI: creer notif   antdContextHolder: affiche dans interface  (ant design)
    useEffect(() => { fetchCategories() }, []);
    // recupere automatiquement les catégorie quand user arrive sur la page

    // transforme un objet JavaScript en paramètres url
    function toQuery(params) {
        const query = new URLSearchParams(
            Object.entries(params).filter(([, value]) => value !== undefined && value !== "")
        ).toString();
        return query ? "?" + query : "";
    }
// effectue une recherche selon les filtres choisis
    // en parametre elle recoit changes qui contient les nouveaux critères de recherche
    function search(name) {
      searchName.current = name.trim(); // utilise current pour acceder a la valeur
      page.current = 1;
        fetchCategories({name: searchName.current}); // recupere les categories dont le nom
    }
// recupere les categorie depuis le serveur ( elle communique avec API)
    async function fetchCategories(params = {}) {
        try {
            const res = await fetchWithAuth(API_PATH + "/category" + toQuery(params));
            if (res.status === 404) { // pas de categorie pour cette recherche
                setCategories([]);
                return;
            }
            if (!res.ok) {
                throw Error(res.status + " " + res.statusText);
            }
            setCategories(await res.json());
        } catch (e) {
            setError(e);
        }
    }
// charger les categories suivantes sans supprimer les precedentes affiches
    async function loadMore() {
        try {
            const res = await fetchWithAuth(API_PATH + "/category" + toQuery({ name: searchName.current, page: page.current + 1 }));
            if (res.status === 404) {
                notifAPI.info({ title: t("category.noMore") });
                return;
            }
            if (!res.ok) {
                throw Error(res.status + " " + res.statusText);
            }
            const next = await res.json();
            setCategories(list => [...list, ...next]); // ajoute resultat a la liste existante
            page.current++;
        } catch (e) {
            notifAPI.error({
                title: t("category.loadError"),
                description: e instanceof TypeError
                    ? t("common.connectionError")
                    : e.message
            });
        }
    }
// supprime une categorie du serveur et de l'affichage
    async function deleteCategory(id) {
        try {
            const res = await fetchWithAuth(API_PATH + "/category/" + id, { method: "delete" });
            if (res.ok) {
                setCategories(list => list.filter(e => e.id !== id));
            } else {

                notifAPI.error({
                    title: t("category.deleteError"),
                    description: (await res.text()) || res.status + " " + res.statusText
                });
            }
        } catch {
            notifAPI.error({
                title: t("category.deleteError"),
                description: t("common.connectionError")
            });
        }
    }

    if (error) {
        return <p style={{ color: "red" }}>{t("category.fetchError")}<br />{error.message} </p>
    }
    if (!categories) {
        return <Spin />;
    }
// affichage
    return (
        <>
            {antdContextHolder}
            <h1>{t("category.title")}</h1>
            <br />
            <Flex justify="space-between">
                <Input.Search
                    placeholder={t("category.search")}
                    onSearch={(value) => search({ name: value })}
                    style={{ width: 200 }}
                />
                <Button type="primary" onClick={() => navigate("new", { relative: "path" })}>{t("category.add")}</Button>
            </Flex>
            <br />
            <div className="category-row category-header">
                <span>{t("common.id")}</span>
                <span>{t("category.icon")}</span>
                <span>{t("common.name")}</span>
                <span>{t("common.actions")}</span>
            </div>
            <Listy
                virtual
                items={categories}
                height={400}
                rowKey="id"
                itemRender={item => (
                    <div className="category-row">
                        <span>{item.id}</span>
                        <span>{item.icon && <img src={item.icon} alt={item.name} height={32} />}</span>
                        <span>{item.name}</span>
                        <span>
              <Flex gap="small" wrap>
                <Button onClick={() => navigate(item.id.toString(), { relative: "path" })}>{t("common.seeModify")}</Button>

                <Popconfirm
                    title={t("common.delete")}
                    description={t("category.deleteConfirm")}
                    onConfirm={() => { deleteCategory(item.id) }}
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
