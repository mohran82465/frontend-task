import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import UserCard from "../components/UserCard";
import { UserContext } from "../context/UserContext";

const UserList = () => {
    const { users, loading, error, searchUser } = useContext(UserContext);
    const [query, setQuery] = useState("");
    const navigate = useNavigate();

    const handleSearch = (e) => {
        const value = e.target.value;
        setQuery(value);
        searchUser(value);
    };

    if (loading) return <div class="flex items-center justify-center min-h-[220px]">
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
    </div>;
    if (error) return <p className="text-center h-screen bg-gray-950 mt-10 text-red-500">{error}</p>;

    return (
        <div className="min-h-screen bg-gray-950 text-white p-6">
            <h1 className="text-3xl font-bold mb-6 text-center">User Management Dashboard</h1>

            <div className="flex justify-center mb-6">
                <div class="flex items-center gap-2 border border-indigo-200 rounded-full px-3 py-1 text-sm text-indigo-600 bg-red-50">
                    <div class="size-1.5 rounded-full bg-indigo-500"></div>
                    <span>Prefered to use pc </span>
                </div>
            </div>
            <div className="flex justify-center mb-6">

                <input
                    type="text"
                    value={query}
                    onChange={handleSearch}
                    placeholder="Search by name or username..."
                    className="w-80 p-2 rounded-lg border border-indigo-500 bg-gray-800 text-white focus:outline-none focus:ring focus:ring-indigo-400"
                />
            </div>
            <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 sm:gap-6 justify-items-center">
                {users.map((user) => (
                    <div key={user.id} onClick={() => navigate(`/user/${user.id}`)} className="cursor-pointer mx-auto py-4">
                        <UserCard name={user.name} username={user.username} email={user.email} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default UserList;
