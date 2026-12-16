// AI MADE COMPONENT (claude opus 5.5)
import { useState } from "react";
import { checkType } from "../utils/checkImageType";
import { Upload, message } from "antd";
import { EditOutlined, PictureOutlined } from "@ant-design/icons";
import { IMAGE_ACCEPT } from "../constants";
import "../styles/editable-image.css"

// Meant to be used inside a Form.Item: it implicitly receives the picked File as `value`
// and reports a new pick through `onChange`.
export default function EditableImage({ src, alt, value, onChange }) {
  const [picked, setPicked] = useState(null); // { file, url } of the last pick
  const [messageAPI, messageContextHolder] = message.useMessage();

  function handlePick(file) {
    if (picked) URL.revokeObjectURL(picked.url);
    setPicked({ file, url: URL.createObjectURL(file) });
    onChange(file);
  }

  // after a page reload the form value is the original URL again, so the original comes back
  const formHoldsPick = picked !== null && picked.file === value;
  const shown = formHoldsPick ? picked.url : src;

  return (
    <>
      {messageContextHolder}
      <Upload
        beforeUpload={file => checkType(file, messageAPI.error)}
        maxCount={1}
        accept={IMAGE_ACCEPT}
        showUploadList={false}
        onChange={(e) => handlePick(e.file)}
      >
        <div className="editable-image" title={`Change ${alt}`}>
          {shown
            ? <img src={shown} alt={alt} />
            : <div className="editable-image__placeholder"><PictureOutlined /></div>}
          <EditOutlined className="editable-image__pen" />
        </div>
      </Upload>
    </>
  );
}
