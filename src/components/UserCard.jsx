import React from "react";

const UserCard = ({ name, username, email }) => {
  const [visible, setVisible] = React.useState(false);
  const [position, setPosition] = React.useState({ x: 0, y: 0 });
  const divRef = React.useRef(null);

  const handleMouseMove = (e) => {
    const bounds = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - bounds.left, y: e.clientY - bounds.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      className="relative w-72 h-64 rounded-xl p-px bg-gray-900 backdrop-blur-md overflow-hidden shadow-lg cursor-pointer"
    >
      <div
        className={`pointer-events-none blur-3xl rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-300 size-60 absolute z-0 transition-opacity duration-500 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        style={{ top: position.y - 120, left: position.x - 120 }}
      />
      <div className="relative z-10 bg-gray-900/80 p-6 h-full w-full rounded-[11px] flex flex-col items-center justify-center text-center">
        <h2 className="text-xl font-bold text-white mb-1">{name}</h2>
        <p className="text-sm text-indigo-400 font-medium mb-2">@{username}</p>
        <p className="text-sm text-gray-400">{email}</p>
      </div>
    </div>
  );
};

export default UserCard;
