import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const UserDetail = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => setUser(res.data))
      .catch(() => setError("Unable to fetch user details."));
  }, [id]);

  if (error) return <p className="text-center h-screen bg-gray-950 mt-10 text-red-500">{error}</p>;
  if (!user) return <div class="flex items-center justify-center min-h-[220px]">
  <div
    class="relative w-32 h-32 text-[#002D5A]"
    aria-label="Loading"
    role="status"
  >
    <div
      class="absolute inset-0 rounded-full blur-md opacity-20 bg-gradient-to-tr from-[#002D5A] via-[#0892A5] to-[#C9910D]"
    ></div>

    <svg viewBox="0 0 120 120" class="relative w-full h-full">
      <g class="origin-center animate-[spin_8s_linear_infinite]">
        <circle
          cx="60"
          cy="60"
          r="54"
          class="fill-none"
          stroke="currentColor"
          stroke-width="3"
          opacity="0.25"
        ></circle>

        <g
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          opacity="0.6"
        >
          <g class="origin-center">
            <line x1="60" y1="6" x2="60" y2="12"></line>
            <line x1="60" y1="108" x2="60" y2="114"></line>
            <line x1="6" y1="60" x2="12" y2="60"></line>
            <line x1="108" y1="60" x2="114" y2="60"></line>
          </g>

          <g>
            <g class="origin-center">
              <line x1="60" y1="8" x2="60" y2="12"></line>
            </g>
            <g class="origin-center rotate-45">
              <line x1="60" y1="8" x2="60" y2="12"></line>
            </g>
            <g class="origin-center rotate-90">
              <line x1="60" y1="8" x2="60" y2="12"></line>
            </g>
            <g class="origin-center rotate-[135deg]">
              <line x1="60" y1="8" x2="60" y2="12"></line>
            </g>
            <g class="origin-center rotate-[22.5deg]">
              <line x1="60" y1="8" x2="60" y2="12"></line>
            </g>
            <g class="origin-center rotate-[67.5deg]">
              <line x1="60" y1="8" x2="60" y2="12"></line>
            </g>
            <g class="origin-center rotate-[112.5deg]">
              <line x1="60" y1="8" x2="60" y2="12"></line>
            </g>
            <g class="origin-center rotate-[157.5deg]">
              <line x1="60" y1="8" x2="60" y2="12"></line>
            </g>
          </g>
        </g>
      </g>

      <g class="origin-center animate-[spin_5s_linear_infinite_reverse]">
        <polygon
          points="60,22 66,60 60,98 54,60"
          fill="#C9910D"
          opacity="0.95"
        ></polygon>
        <polygon
          points="22,60 60,66 98,60 60,54"
          fill="#0892A5"
          opacity="0.9"
        ></polygon>
        <circle
          cx="60"
          cy="60"
          r="6"
          fill="white"
          stroke="currentColor"
          stroke-width="2"
        ></circle>
      </g>

      <g class="origin-center animate-[swing_1.8s_ease-in-out_infinite]">
        <line
          x1="60"
          y1="60"
          x2="60"
          y2="18"
          stroke="#C9910D"
          stroke-width="3"
          stroke-linecap="round"
        ></line>
        <circle cx="60" cy="60" r="3" fill="#C9910D"></circle>
      </g>

      <g class="origin-center">
        <path
          d="M12 82 Q 24 76 36 82 T 60 82 T 84 82 T 108 82"
          fill="none"
          stroke="#0892A5"
          stroke-width="3"
          class="animate-[waveDash_2.2s_linear_infinite]"
        ></path>
        <path
          d="M12 90 Q 24 84 36 90 T 60 90 T 84 90 T 108 90"
          fill="none"
          stroke="#4E3822"
          stroke-width="2"
          opacity="0.4"
          class="animate-[waveDash_3s_linear_infinite, bob_2.4s_ease-in-out_infinite]"
        ></path>
      </g>
    </svg>
  </div>
</div>
;

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      <button
        onClick={() => navigate("/")}
        className="mb-6 bg-indigo-600 px-4 py-2 rounded hover:bg-indigo-700"
      >
        ← Back to List
      </button>

      <div className="bg-gray-900 p-8 rounded-xl max-w-lg mx-auto shadow-lg">
        <h2 className="text-3xl font-bold mb-4">{user.name}</h2>
        <p><spam className="font-bold">Username:</spam> {user.username}</p>
        <p><spam className="font-bold">Email:</spam> {user.email}</p>
        <p><spam className="font-bold">Phone:</spam> {user.phone}</p>
        <p><spam className="font-bold">Website:</spam> {user.website}</p>
        <p><spam className="font-bold">Company:</spam> {user.company?.name}</p>
        <p><spam className="font-bold">Address:</spam> {user.address?.city}, {user.address?.street}</p>
      </div>
    </div>
  );
};

export default UserDetail;
