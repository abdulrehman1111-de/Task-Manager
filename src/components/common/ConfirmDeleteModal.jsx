import { useState } from "react";
import { Modal } from "antd";
import { ExclamationCircleFilled } from "@ant-design/icons";

function ConfirmDeleteModal({
  open,
  title,
  okText,
  onClose,
  onConfirm,
  children,
}) {
  const [busy, setBusy] = useState(false);

  async function confirm() {
    setBusy(true);

    try {
      await onConfirm();
    } finally {
      setBusy(false);
    }
  }

  return (
    <Modal
      open={open}
      width={460}
      title={
        <span className="flex items-center gap-2">
          <ExclamationCircleFilled className="text-danger" />
          {title}
        </span>
      }
      okText={okText}
      okButtonProps={{ danger: true }}
      confirmLoading={busy}
      onOk={confirm}
      onCancel={busy ? undefined : onClose}
    >
      {children}
    </Modal>
  );
}

export default ConfirmDeleteModal;
