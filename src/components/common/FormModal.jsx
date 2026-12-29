import { useState } from "react";
import { Form, Modal } from "antd";

// A reusable modal that contains one Ant Design form.
function FormModal({
  open,
  title,
  intro,
  okText,
  initialValues,
  onClose,
  onSubmit,
  form,
  children,
  width = 540,
  ...formProps
}) {
  const [ownForm] = Form.useForm();
  const formInstance = form ?? ownForm;
  const [saving, setSaving] = useState(false);

  async function submit(values) {
    setSaving(true);

    try {
      await onSubmit(values);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal
      open={open}
      title={title}
      width={width}
      okText={okText}
      onOk={() => formInstance.submit()}
      confirmLoading={saving}
      onCancel={saving ? undefined : onClose}
      destroyOnHidden
    >
      {intro && <p className="m-0 mb-4 text-[13px] text-ink-2">{intro}</p>}

      <Form
        {...formProps}
        form={formInstance}
        layout="vertical"
        initialValues={initialValues}
        onFinish={submit}
        disabled={saving}
        preserve={false}
      >
        {children}
      </Form>
    </Modal>
  );
}

export default FormModal;
