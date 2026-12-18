import { useEffect, useState } from "react";
import { Select } from "antd";
import { API_PATH } from "../constants";
import { fetchWithAuth } from "../context/Auth";


export default function SoftwareSelect({ open, value, onChange, placeholder }) {
    const [options, setOptions] = useState([]);

    useEffect(() => {
        async function fetchOptions() {
            try {

                const res = await fetchWithAuth(API_PATH + "/software/search?open=" + open + "&limit=100");
                if (!res.ok) { // 404 : no software
                    setOptions([]);
                    return;
                }
                const software = await res.json();
                setOptions(software.map(s => ({ value: s.id, label: s.name })));
            } catch {
                setOptions([]);
            }
        }
        fetchOptions();
    }, [open]);

    return (
        <Select
            showSearch={{optionFilterProp:"label"}}
            options={options}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
        />
    );
}
