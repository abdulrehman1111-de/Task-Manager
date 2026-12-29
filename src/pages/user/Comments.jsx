import { useState } from "react";
import { useSelector } from "react-redux";
import { Avatar, Button, Input, Popconfirm, Spin } from "antd";
import SectionCard from "../../components/common/SectionCard.jsx";
import { useComments } from "../../features/comments/useComments.js";
import {
  createComment,
  deleteComment,
  updateComment,
} from "../../services/commentService.js";
import { formatDateTime } from "../../utils/format.js";

function Composer({ label, initial = "", onSave, onCancel }) {
  const [text, setText] = useState(initial);
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);

    try {
      const saved = await onSave(text.trim());
      if (saved) setText("");
    } finally {
      setSaving(false);
    }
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
          <Button size="small" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </div>
  );
}

function CommentItem({ comment, myId, role, onReply, change }) {
  const [editing, setEditing] = useState(false);
  const author = comment.author ?? {
    name: "Team member",
    initials: "?",
    color: "#6e6e7e",
  };
  const canManage = role === "Admin" || comment.author?.id === myId;

  async function saveEdit(text) {
    const saved = await change(() => updateComment(comment.id, text));
    if (saved) setEditing(false);
    return saved;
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
            <Button type="text" size="small" onClick={onReply}>
              Reply
            </Button>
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
                <Button type="text" size="small" danger>
                  Delete
                </Button>
              </Popconfirm>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function Comments({ taskId }) {
  const role = useSelector((state) => state.auth.user.role);
  const myId = useSelector((state) => String(state.auth.user._id));
  const { comments, status, change, retry } = useComments(taskId);
  const [replyTo, setReplyTo] = useState(null);

  async function reply(text, parentId) {
    const saved = await change(() => createComment(taskId, text, parentId));
    if (saved) setReplyTo(null);
    return saved;
  }

  const rootComments = comments.filter((comment) => !comment.parentId);

  return (
    <SectionCard
      title={`Comments (${comments.length})`}
      bodyClassName="space-y-4 p-4"
    >
      {status === "loading" && (
        <div
          className="flex justify-center"
          role="status"
          aria-label="Loading comments"
        >
          <Spin />
        </div>
      )}

      {status === "failed" && (
        <p className="m-0 text-xs text-danger">
          Comments could not be loaded.
          <Button type="link" size="small" onClick={retry}>
            Retry
          </Button>
        </p>
      )}

      {status === "ready" && comments.length === 0 && (
        <p className="m-0 text-xs text-ink-3">No comments yet.</p>
      )}

      {rootComments.map((comment) => {
        const replies = comments.filter((item) => item.parentId === comment.id);

        return (
          <div key={comment.id} className="space-y-3">
            <CommentItem
              comment={comment}
              myId={myId}
              role={role}
              change={change}
              onReply={() => setReplyTo(comment.id)}
            />

            <div className="ml-5 space-y-3 border-l border-line pl-4">
              {replies.map((item) => (
                <CommentItem
                  key={item.id}
                  comment={item}
                  myId={myId}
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
        );
      })}

      <Composer
        label="Write a comment"
        onSave={(text) => change(() => createComment(taskId, text))}
      />
    </SectionCard>
  );
}

export default Comments;
