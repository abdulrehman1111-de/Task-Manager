import { Avatar, Tooltip } from "antd";

function AvatarGroup({ users = [], max = 3, size = 28 }) {
  return (
    <Avatar.Group
      max={{
        count: max,
        style: { backgroundColor: "#2a2a33", color: "#a1a1b0", fontSize: 10 },
      }}
      size={size}
    >
      {users.map((user) => (
        <Tooltip key={user.id} title={user.name}>
          <Avatar
            style={{
              backgroundColor: user.color,
              fontSize: 10,
              fontWeight: 600,
              border: "2px solid #202027",
            }}
          >
            {user.initials}
          </Avatar>
        </Tooltip>
      ))}
    </Avatar.Group>
  );
}

export default AvatarGroup;
