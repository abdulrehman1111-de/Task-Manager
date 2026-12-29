import { useState } from 'react'
import { Form, Modal } from 'antd'

// A modal holding one form. The submit button shows progress while saving,
// and the form is rebuilt from initialValues each time the modal opens.
function FormModal({ open, title, intro, okText, initialValues, onClose, onSubmit, form, children, width = 540, ...formProps }) {
  const [ownForm] = Form.useForm()
  const instance = form ?? ownForm
  const [saving, setSaving] = useState(false)

  const submit = async (values) => {
    setSaving(true)
    await onSubmit(values)
    setSaving(false)
  }

  return (
    <Modal
      open={open}
      title={title}
      width={width}
      okText={okText}
      onOk={() => instance.submit()}
      confirmLoading={saving}
      onCancel={saving ? undefined : onClose}
      destroyOnHidden
    >
      {intro && <p className="m-0 mb-4 text-[13px] text-ink-2">{intro}</p>}
      <Form {...formProps} form={instance} layout="vertical" initialValues={initialValues} onFinish={submit} disabled={saving} preserve={false}>
        {children}
      </Form>
    </Modal>
  )
}

export default FormModal
