import { useState } from 'react'
import { useSelector } from 'react-redux'
import { Avatar, Button, Input, Popconfirm, Spin } from 'antd'
import SectionCard from '../../components/common/SectionCard.jsx'
import { useComments } from '../../features/comments/useComments.js'
import { createComment, deleteComment, updateComment } from '../../services/commentService.js'
import { formatDateTime } from '../../utils/format.js'

function Composer({ label, initial = '', onSave, onCancel }) {
  const [text, setText] = useState(initial)
  const [saving, setSaving] = useState(false)

  const save = async () => {
    setSaving(true)
    const ok = await onSave(text.trim())
    setSaving(false)
    if (ok) setText('')
  }

  return (
    <div className="space-y-2">
      <Input.TextArea
        value={text}
        onChange={(event) => setText(event.target.value)}
        autoSize={{ minRows: 2 }}
        maxLength={5000}
        placeholder={label}
        aria-label={label}
      />

      <div className="flex gap-2">
        <Button
          type="primary"
          size="small"
          loading={saving}
          disabled={!text.trim()}
          onClick={save}
        >
          Save
        </Button>

        {onCancel && (
          <Button size="small" onClick={onCancel}>Cancel</Button>
        )}
      </div>
    </div>
  )
}

function CommentItem({ comment, onReply, change, role }) {
  const myId = useSelector((state) => String(state.auth.user._id))
  const [editing, setEditing] = useState(false)

  if (comment.deleted) {
    return <p className="m-0 text-xs italic text-ink-3">Comment deleted</p>
  }

  const author = comment.author ?? {
    name: 'Team member',
    initials: '?',
    color: '#6e6e7e',
  }

  const isMine = comment.author?.id === myId
  const canManage = role === 'Admin' || isMine

  const saveEdit = async (text) => {
    const ok = await change(() => updateComment(comment.id, text))
    if (ok) setEditing(false)
    return ok
  }

  return (
    <div className="flex gap-3">
      <Avatar
        size={28}
        style={{ backgroundColor: author.color, fontSize: 11, flexShrink: 0 }}
      >
        {author.initials}
      </Avatar>

      <div className="min-w-0 flex-1">
        <div className="text-xs text-ink-3">
          <span className="mr-2 font-medium text-ink">{author.name}</span>
          {formatDateTime(comment.createdAt)}
        </div>

        {editing ? (
          <Composer
            label="Edit your comment"
            initial={comment.text}
            onCancel={() => setEditing(false)}
            onSave={saveEdit}
          />
        ) : (
          <p className="m-0 text-[13px] break-words whitespace-pre-wrap text-ink-2">
            {comment.text}
          </p>
        )}

        <div className="-ml-2 flex gap-1">
          {onReply && (
            <Button type="text" size="small" onClick={onReply}>Reply</Button>
          )}

          {canManage && !editing && (
            <>
              <Button type="text" size="small" onClick={() => setEditing(true)}>
                Edit
              </Button>

              <Popconfirm
                title="Delete this comment?"
                okText="Delete"
                onConfirm={() => change(() => deleteComment(comment.id))}
              >
                <Button type="text" size="small" danger>Delete</Button>
              </Popconfirm>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

function Comments({ taskId }) {
  const role = useSelector((state) => state.auth.user.role)
  const { comments, status, change, retry } = useComments(taskId)
  const [replyTo, setReplyTo] = useState(null)

  const reply = async (text, parentId) => {
    const ok = await change(() => createComment(taskId, text, parentId))
    if (ok) setReplyTo(null)
    return ok
  }

  return (
    <SectionCard
      title={`Comments (${comments.length})`}
      bodyClassName="space-y-4 p-4"
    >
      {status === 'loading' && (
        <div className="flex justify-center" role="status" aria-label="Loading comments">
          <Spin />
        </div>
      )}

      {status === 'failed' && (
        <p className="m-0 text-xs text-danger">
          Comments could not be loaded.
          <Button type="link" size="small" onClick={retry}>Retry</Button>
        </p>
      )}

      {status === 'ready' && !comments.length && (
        <p className="m-0 text-xs text-ink-3">No comments yet.</p>
      )}

      {comments.filter((comment) => !comment.parentId).map((comment) => (
        <div key={comment.id} className="space-y-3">
          <CommentItem
            comment={comment}
            role={role}
            change={change}
            onReply={() => setReplyTo(comment.id)}
          />

          <div className="ml-5 space-y-3 border-l border-line pl-4">
            {comments
              .filter((reply) => reply.parentId === comment.id)
              .map((reply) => (
                <CommentItem
                  key={reply.id}
                  comment={reply}
                  role={role}
                  change={change}
                />
              ))}

            {replyTo === comment.id && (
              <Composer
                label="Write a reply"
                onCancel={() => setReplyTo(null)}
                onSave={(text) => reply(text, comment.id)}
              />
            )}
          </div>
        </div>
      ))}

      <Composer
        label="Write a comment"
        onSave={(text) => change(() => createComment(taskId, text))}
      />
    </SectionCard>
  )
}

export default Comments
