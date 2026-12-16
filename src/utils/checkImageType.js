import { Upload } from "antd";

// returning false keeps the file without letting antd upload it,
// LIST_IGNORE drops a wrong file type so onChange is not called
export function checkType(file, error) {
  if (["image/webp", "image/png", "image/jpeg"].includes(file.type))
    return false;
  error("Only WebP, PNG and JPG images are accepted");
  return Upload.LIST_IGNORE;
}
